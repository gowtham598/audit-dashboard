from fastapi import FastAPI, Request, Response, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
import logging
import time
import jwt

# Configure logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("API_GATEWAY")

app = FastAPI(title="Activity Log Dashboard API Gateway")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow React frontend port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BACKEND_URL = "http://localhost:8082"
TASK_SERVICE_URL = "http://localhost:8002"

def extract_username(request: Request) -> str:
    """Extracts username from JWT authorization header without signature validation"""
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
        try:
            # Decode payload without verifying signature to extract username
            payload = jwt.decode(token, options={"verify_signature": False})
            return payload.get("sub", "anonymous")
        except Exception:
            return "anonymous"
    return "anonymous"

@app.middleware("http")
async def log_and_time_middleware(request: Request, call_next):
    start_time = time.time()
    
    # Process request
    response = await call_next(request)
    
    duration = time.time() - start_time
    username = extract_username(request)
    client_ip = request.client.host if request.client else "unknown"
    
    logger.info(
        f"User: {username} | IP: {client_ip} | Method: {request.method} | "
        f"Path: {request.url.path} | Status: {response.status_code} | Duration: {duration:.4f}s"
    )
    
    # Track API requests and errors in the audit database
    # Avoid logging the log-creating endpoints to prevent an infinite loop
    path = request.url.path
    if (
        request.method != "OPTIONS" 
        and not path.startswith("/logs")
        and not path.startswith("/auth/login") 
        and not path.startswith("/auth/register")
        and not path.startswith("/auth/logout")
    ):
        severity = "LOW"
        status = "SUCCESS"
        if response.status_code >= 400:
            severity = "HIGH"
            status = "FAILED"
            
        action = f"API_REQUEST: {request.method} {path}"
        if response.status_code >= 400:
            action = f"API_ERROR: {request.method} {path} (Status {response.status_code})"
            
        # Post the log entry to Spring Boot in a fire-and-forget fashion
        log_payload = {
            "action": action,
            "severity": severity,
            "status": status,
            "ipAddress": client_ip,
            "username": username
        }
        
        # We do this asynchronously to not block the current request
        try:
            # We construct a separate httpx client for logging
            async with httpx.AsyncClient() as client:
                headers = {}
                auth_val = request.headers.get("Authorization")
                if auth_val:
                    headers["Authorization"] = auth_val
                await client.post(f"{BACKEND_URL}/logs", json=log_payload, headers=headers, timeout=2.0)
        except Exception as e:
            logger.error(f"Failed to log API request to backend: {str(e)}")
            
    return response

@app.api_route("/{path:path}", methods=["GET", "POST", "PUT", "DELETE"])
async def gateway_proxy(request: Request, path: str):
    """
    Catch-all route that forwards HTTP requests to either the Spring Boot backend or Task Service.
    """
    if path.startswith("task"):
        target_url = f"{TASK_SERVICE_URL}/{path}"
    else:
        target_url = f"{BACKEND_URL}/{path}"
    
    # Copy incoming headers
    headers = dict(request.headers)
    # Remove 'host' header to let httpx compute it for the target url
    headers.pop("host", None)
    
    # Read the request body
    body = await request.body()
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.request(
                method=request.method,
                url=target_url,
                headers=headers,
                params=dict(request.query_params),
                content=body,
                timeout=30.0
            )
            
            # Return backend response back to the client
            return Response(
                content=response.content,
                status_code=response.status_code,
                headers=dict(response.headers)
            )
    except httpx.RequestError as e:
        raise HTTPException(
            status_code=502, 
            detail=f"Gateway error connecting to Spring Boot backend: {str(e)}"
        )

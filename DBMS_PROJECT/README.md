# SecureAudit | Activity Log and Audit Trail Dashboard

SecureAudit is a modern, high-fidelity security command center designed for monitoring system activity, auditing events, tracking failed authentication attempts, and aggregating real-time threat levels.

The project features a full three-tier architecture:
1. **Frontend**: React + Vite + TailwindCSS + Redux Toolkit + Recharts + Lucide Icons (Runs on `http://localhost:5173`)
2. **API Gateway**: FastAPI + `httpx` + PyJWT (Runs on `http://localhost:8000`)
3. **Core Backend**: Spring Boot + Spring Security + JPA + JWT + PostgreSQL (Runs on `http://localhost:8080`)
4. **Database**: PostgreSQL (Runs locally on `5432`)

---

## Architecture Flow

```
   [React Frontend] (Port 5173)
         ↓  (Only talks to Gateway)
  [FastAPI Gateway]  (Port 8000)
         ↓  (Proxies & validation)
  [Spring Boot Service] (Port 8080)
         ↓  (JPA / Hibernate)
    [PostgreSQL] (Port 5432)
```

- **Unified CORS & Access**: Frontend communicates exclusively with the FastAPI Gateway. FastAPI intercepts requests, decodes/verifies authentication metrics, logs API metadata to console, tracks errors automatically in the database, and proxies requests to Spring Boot.
- **Access Control Policies**: Role-based access is active:
  - `ADMIN` Role: Has full clearance to view, filter, and delete audit logs.
  - `USER` Role: Read-only access to view logs and dashboard analytics. Attempts to make deletion calls will return `403 Forbidden` from Spring Security.

---

## Step 1: PostgreSQL Setup

Make sure PostgreSQL is running locally on port `5432` with credentials (`postgres`/`3847`).

1. Log in to your PostgreSQL command shell (`psql`) or open PGAdmin.
2. Create the database named `audit_db`:
   ```sql
   CREATE DATABASE audit_db;
   ```
3. Hibernate will automatically construct the required indexes and tables (`users`, `activity_logs`) when the Spring Boot backend initializes.

---

## Step 2: Spring Boot Backend Setup

Ensure you have **Java 17** installed.

1. Navigate to the `BACKEND` directory:
   ```bash
   cd BACKEND
   ```
2. Build the project using Maven wrapper:
   ```bash
   mvn clean install
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
4. The service will boot up on `http://localhost:8080`.

---

## Step 3: FastAPI Gateway Setup

Ensure you have **Python 3.9+** and `pip` installed.

1. Navigate to the `BACKEND_GATEWAY` directory:
   ```bash
   cd BACKEND_GATEWAY
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the FastAPI gateway:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
5. The gateway will run on `http://localhost:8000`, logging incoming API metadata, handling gateway routing, and auditing requests.

---

## Step 4: React Frontend Setup

Ensure you have **Node.js** and `npm` installed.

1. Navigate to the `FRONTEND` directory:
   ```bash
   cd FRONTEND
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Boot up the Vite developer server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## Quick Testing Flow

1. Register a new user:
   - Click the "Register for access" link on the Login page.
   - Enter details. Set role to `ADMIN` for deletion rights, or `USER` for read-only rights.
2. Log in using your registered credentials.
3. You will be redirected to the **Overview Dashboard**:
   - Check out cards showing total logs, failures, and active users.
   - Inspect the Recharts distribution visualizations.
   - View the "Recent System Audits" stream.
4. Navigate to the **Audit Trail** using the left Sidebar:
   - Perform live keyword queries using the search input.
   - Filter logs by action, username, severity (LOW, MEDIUM, HIGH), and start/end dates.
   - If logged in as `ADMIN`, you can click the red garbage can button to delete specific audit logs. If logged in as `USER`, this button is hidden.

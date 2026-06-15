# Smoke test script for backend registration
# Usage: run this from the BACKEND folder in PowerShell after installing Maven (or adjust to use your IDE build)

param(
  [string]$DbHost = 'localhost',
  [string]$DbName = 'Audit_Log',
  [string]$DbUser = 'postgres',
  [string]$DbPassword = $env:DB_PASSWORD,
  [int]$ServerPort = $(if ($env:SERVER_PORT) { [int]$env:SERVER_PORT } else { 8081 }),
  [string]$Username = 'smoketestuser',
  [string]$Email = 'smoketest@example.com',
  [string]$Password = 'Secret123',
  [string]$Role = 'USER'
)

function Wait-ForPort {
  param($host, $port, $timeoutSec = 60)
  $end = (Get-Date).AddSeconds($timeoutSec)
  while ((Get-Date) -lt $end) {
    try {
      $sock = New-Object System.Net.Sockets.TcpClient
      $async = $sock.BeginConnect($host, $port, $null, $null)
      $wait = $async.AsyncWaitHandle.WaitOne(1000)
      if ($wait -and $sock.Connected) {
        $sock.EndConnect($async)
        $sock.Close()
        return $true
      }
    } catch { }
    Start-Sleep -Seconds 1
  }
  return $false
}

# Build the project if Maven exists
if (Get-Command mvn -ErrorAction SilentlyContinue) {
  Write-Host "Building project with Maven..."
  mvn -DskipTests package
} else {
  Write-Host "Maven not found on PATH. Please build with your IDE or install Maven and re-run this script. Exiting."
  exit 1
}

# Find jar
$jar = Get-ChildItem -Path .\target -Filter "*.jar" -Recurse | Where-Object { $_.Name -notmatch "original" } | Select-Object -First 1
if (-not $jar) {
  Write-Host "Jar not found in target/. Ensure the build succeeded."; exit 1
}

# Start the jar in background
Write-Host "Starting backend jar: $($jar.FullName)"
$proc = Start-Process -FilePath java -ArgumentList "-jar`, `"$($jar.FullName)`"" -PassThru -WindowStyle Hidden

if (-not $DbPassword) {
  Write-Host "DB_PASSWORD is required. Set it to the PostgreSQL password before running this script."
  exit 1
}

Write-Host "Waiting for server to listen on port $ServerPort..."
if (-not (Wait-ForPort -host 'localhost' -port $ServerPort -timeoutSec 60)) {
  Write-Host "Server did not start within timeout. Check logs."; exit 1
}
Write-Host "Server is up. Checking health endpoint..."

$baseUrl = "http://localhost:$ServerPort"
curl.exe -s "$baseUrl/health"
Write-Host "`nPosting test registration..."

$payload = @{ username = $Username; email = $Email; password = $Password; role = $Role } | ConvertTo-Json
try {
  $resp = curl.exe -s -X POST "$baseUrl/auth/register" -H "Content-Type: application/json" -d $payload
  Write-Host "Response:`n$resp"

  $loginPayload = @{ username = $Username; password = $Password } | ConvertTo-Json
  $login = curl.exe -s -X POST "$baseUrl/auth/login" -H "Content-Type: application/json" -d $loginPayload | ConvertFrom-Json
  Write-Host "Login succeeded for $($login.username)."

  curl.exe -s "$baseUrl/analytics/summary" -H "Authorization: Bearer $($login.token)"
  Write-Host "`n"
  curl.exe -s "$baseUrl/logs?page=0&size=5" -H "Authorization: Bearer $($login.token)"
  Write-Host "`n"
} catch {
  Write-Host "HTTP request failed: $_"
}

# Optionally check DB if psql exists
if (Get-Command psql -ErrorAction SilentlyContinue) {
  Write-Host "Querying database for created user..."
  $env:PGPASSWORD = $DbPassword
  psql -h $DbHost -U $DbUser -d $DbName -c "SELECT id, username, email, role FROM users WHERE username = '$Username';"
} else {
  Write-Host "psql not found; skipping DB check. Use pgAdmin or install psql to run automatic checks."
}

Write-Host "Smoke test finished. Kill the backend process if desired (PID: $($proc.Id))."

# End of script

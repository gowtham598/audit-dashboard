# Audit Backend Testing Guide

This backend is the Spring Boot REST API for the audit dashboard. It uses PostgreSQL only.

## Prerequisites

- Java 17
- Maven
- PostgreSQL running locally
- pgAdmin or any PostgreSQL client

## Configure PostgreSQL

Create the database used by the application:

```sql
CREATE DATABASE "Audit_Log";
```

Set runtime credentials before starting Spring Boot:

```powershell
$env:DB_URL="jdbc:postgresql://localhost:5432/Audit_Log"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your_pg_password"
```

The backend reads these values from `src/main/resources/application.properties`.

## Run

From the `BACKEND` directory:

```bash
mvn spring-boot:run
```

The API runs on `http://localhost:8082` by default.

## Validate

Health:

```bash
curl http://localhost:8082/health
```

Register:

```bash
curl -X POST http://localhost:8081/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"tester","email":"tester@example.com","password":"secret","role":"USER"}'
```

Login:

```bash
curl -X POST http://localhost:8081/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"tester","password":"secret"}'
```

Use the returned JWT as `Authorization: Bearer <token>` for `/logs` and `/analytics/summary`.

## Frontend

In the frontend `.env`:

```text
VITE_API_URL=http://localhost:8081
```

Restart Vite after changing `.env`.

## Smoke Test

After setting `DB_PASSWORD`, run:

```powershell
.\smoke-test.ps1
```

The smoke test validates startup, `/health`, registration, login, analytics, logs, and the PostgreSQL user row.

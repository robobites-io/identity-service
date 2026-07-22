# Robobites Identity Service

Identity Service owns customer accounts, sign-in, operator lookups, and short-lived delivery sessions for Robobites.

## Features

- Customer registration and profile lookup
- Email and password sign-in
- Session refresh for mobile clients
- Operator account listing for support workflows
- Readiness endpoint for service routing

## Setup

Install Node.js 20 or newer, then install packages:

```powershell
npm install
```

Create a `.env` file when local overrides are needed:

```powershell
PORT=4100
CORS_ORIGIN=http://localhost:5173
```

## Usage

Start the API:

```powershell
npm start
```

Useful routes:

- `GET /health`
- `POST /accounts/register`
- `POST /sessions`
- `POST /sessions/refresh`
- `GET /me`
- `GET /admin/accounts`

The service stores data in memory for local development. Production deployments attach the same route layer to the account store managed by the platform.

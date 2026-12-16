# 🛠️ Maddad – IT Support & Asset Management Platform
 
Maddad is a full-stack enterprise IT support and asset management system built with **ASP.NET Core Web API**, **React (TypeScript)**, **Redux Toolkit**, **EF Core**, and **SQL Server**. It manages the complete lifecycle of IT assets and support tickets with strict business rules, audit trails, and dynamic SLA tracking.
 
![.NET](https://img.shields.io/badge/.NET-8-512BD4?logo=dotnet&logoColor=white)
![C#](https://img.shields.io/badge/C%23-ASP.NET%20Core%20Web%20API-239120?logo=csharp&logoColor=white)
![React](https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react&logoColor=black)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-state%20management-764ABC?logo=redux&logoColor=white)
![EF Core](https://img.shields.io/badge/EF%20Core-ORM-512BD4?logo=dotnet&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL%20Server-T--SQL-CC2927?logo=microsoftsqlserver&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20Refresh%20Tokens-000000?logo=jsonwebtokens&logoColor=white)
![MUI](https://img.shields.io/badge/UI-Material%20UI%20(RTL)-007FFF?logo=mui&logoColor=white)
 
## 📋 Table of Contents
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture & Engineering Highlights](#️-architecture--engineering-highlights)
- [Security Architecture](#-security-architecture)
- [Database Overview](#️-database-overview-sql-server)
- [Main API Endpoints](#-main-api-endpoints)
- [Getting Started](#-getting-started)
- [Roadmap](#-roadmap)
- [Author](#-author)
 
## ✨ Key Features
- **Asset Lifecycle Management:** Create, update, assign, return, and transfer assets with full history tracking.
- **Assignment Workflows:** Transaction-safe Assign, Return, and Transfer operations with status validation (`Available`, `InUse`, `InMaintenance`, `Retired`).
- **Ticket Management:** Employee ticket creation, Admin dispatching to technicians, and state-machine workflow (`Open → Assigned → InProgress → Resolved → Closed / Canceled`).
- **Dynamic SLA Calculation:** Real-time SLA breach detection without storing redundant flags in the database.
- **Security:** JWT Authentication with Refresh Tokens, BCrypt password hashing, Role-based & Policy-based authorization (`CanAccessAsset`), and IP Rate Limiting.
- **Modern RTL Arabic UI:** Material UI with Dark/Light themes, Glassmorphism modals, server-side pagination, and advanced filtering.
 
## 🧰 Tech Stack
| Layer | Technologies |
|-------|--------------|
| **Backend** | ASP.NET Core Web API, C#, EF Core, LINQ, SQL Server (T-SQL), Swagger |
| **Frontend** | React, Vite, TypeScript, Redux Toolkit, React Router, Axios, MUI |
| **Security** | JWT Bearer, Refresh Tokens, BCrypt.Net, Policy-based Authorization, Rate Limiting |
| **Patterns** | Result Pattern (`Result<T>`), Rule Engine (Delegates/Funcs), Explicit Transactions, AsNoTracking Projections, Immutable `record` DTOs |
 
## 🏗️ Architecture & Engineering Highlights
- **Thin Controllers & Workflow Services:** Business logic isolated in `TicketWorkflowService` and `AssetAssignmentService`.
- **Rule Engine with Delegates:** Assignment validation expressed as `List<Func<Ticket, User, string?>>` for extensible business rules.
- **Atomic Transactions:** Explicit EF Core transactions (`BeginTransactionAsync`) ensure that ticket assignment, status update, and history logging succeed or fail together.
- **Database-Level Defense:** Filtered Unique Index on `TicketAssignments(TicketID) WHERE UnassignedAt IS NULL` prevents concurrent double-assignment; `RowVersion` handles concurrency on `Asset`.
- **Dynamic SLA:** Computed in LINQ projections using `DueAt < UtcNow` and active status checks — no stale `IsBreached` flag to keep in sync.
 
## 🔐 Security Architecture
 
Maddad is built on **six layers of defense**, each one covering what the layer before it cannot.
 
### 1. Transport Layer — HTTPS
All traffic between the browser and the frontend is served over HTTPS (Vercel). See [Demo vs. Production](#-demo-vs-production-notes) below for how this is handled across the frontend/backend split in the current demo deployment.
 
### 2. CORS (Cross-Origin Resource Sharing)
The API only accepts requests from the Maddad frontend's origin. This stops a script running on another site from quietly calling the API using a logged-in user's browser session.
 
### 3. Authentication — JWT + Refresh Tokens
- Login issues a short-lived **JWT access token** plus a **refresh token**.
- Refresh tokens **rotate** on every use (the old one is revoked and a new one issued), so a leaked refresh token has a limited window of use.
- Passwords are hashed with **BCrypt** — never stored or logged in plain text.
- Every API request must carry a valid, signed, unexpired token; there is no anonymous access to protected endpoints.
 
### 4. Authorization — Roles + Resource Ownership
Authorization runs on two levels, not one:
- **Role-Based (RBAC):** `[Authorize(Roles = "Admin")]` gates admin-only actions (creating users, assigning tickets, managing assets) at the controller/action level.
- **Policy-Based Ownership (`CanAccessAsset`):** Being an "Employee" isn't enough to read *any* asset — the policy checks that the asset is actually assigned to *that* employee, that a technician is only shown assets tied to their own tickets/work records, and that Admins see everything. This is enforced server-side, independent of what the UI shows or hides.
 
### 5. Rate Limiting
A fixed-window limiter (`AuthLimiter`) caps authentication requests per IP (5 requests/minute), blunting brute-force and credential-stuffing attempts against the login endpoint.
 
### 6. Token Lifecycle & Production Hardening
- Short access-token lifetimes limit the damage window if a token is ever exposed; refresh rotation limits it further.
- Centralized error handling returns consistent `401`/`403` responses without leaking stack traces or internal structure.
- Input validation and DB-level constraints (unique indexes, required fields, row versioning) back up the application-layer checks above — defense in depth, not a single point of failure.
 
### 📝 Demo vs. Production Notes
- **Frontend** is served over HTTPS via Vercel.
- **Backend** (ASP.NET Core) is hosted on a free tier without automatic HTTPS for this demo.
- To avoid browser **Mixed Content** blocks without breaking the public demo, Vercel Rewrites act as a server-side **reverse proxy** (`/api/*` and `/images/*`), forwarding requests to the backend. `ForwardedHeaders` is configured in ASP.NET Core so rate limiting sees the real client IP rather than the proxy's.
- **Known trade-off:** the internal hop between Vercel and the backend uses HTTP in this free-tier demo setup — it is not exposed to the public internet directly, but it is not encrypted either.
- **Production path:** enable HTTPS/Let's Encrypt on the backend origin (or place it behind Cloudflare Tunnel / a private VPC), restrict CORS to the production frontend domain only, and optionally enforce a shared proxy secret header (`X-Proxy-Secret`) so the origin only accepts traffic that actually came through the proxy.
 
## 🗄️ Database Overview (SQL Server)
Main tables:
`Users`, `Roles`, `Asset`, `AssetType`, `AssetStatuses`, `Location`, `AssetAssignments`, `Tickets`, `TicketStatuses`, `Priorities`, `TicketAssignments`, `TicketStatusHistory`, `TechnicalWorkRecords`, `TicketComments`.
 
## 📡 Main API Endpoints
- **Assets:** `GET /api/Assest/All`, `POST /api/Assest/Create`, `PUT /api/Assest/{id}`, `GET /api/Assest/{id}`, `DELETE /api/Assest/{id}`
- **Asset Assignments:** `POST /api/AssetAssignments/assign`, `PUT /api/AssetAssignments/return`, `POST /api/AssetAssignments/transfer`
- **Tickets:** `GET /api/Tickets`, `GET /api/Tickets/summary`, `POST /api/Tickets/{id}/assign`, `GET /api/Tickets/{id}/assignments`, `GET /api/Tickets/{id}/history`
 
## 🚀 Getting Started
1. Clone the repository.
2. Restore the SQL Server database (`Maddad`).
3. Update the connection string in `appsettings.json`.
4. Run the backend: `dotnet run`
5. Run the frontend: `npm install && npm run dev`
 
## 📌 Roadmap
- Technician & Employee ticket dashboards.
- Ticket comments, technical work records, and resolution confirmation flow.
- Unassign / Reassign / Priority change endpoints with SLA recalculation.
- Asset & Ticket details pages integration.
 
## 👤 Author
**Yahya** – Full Stack Developer
[GitHub](https://github.com/yahya-234063)
 

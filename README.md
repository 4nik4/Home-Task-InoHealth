# Patient Monitoring Dashboard

A full-stack application that displays time series data of mocked patient lab results. Built with **Next.js**, **tRPC**, **Prisma**, **PostgreSQL**, and **Docker**.


## Tech Stack

| Layer      | Technology                  |
| ---------- | --------------------------- |
| Frontend   | React (Next.js 14)          |
| API        | tRPC v11                    |
| ORM        | Prisma                      |
| Database   | PostgreSQL 16 (Docker)      |
| Styling    | Tailwind CSS                |
| Container  | Docker Compose              |

---

## Prerequisites

- **Node.js** >= 18
- **Docker** & Docker Compose
- **npm** or **yarn**

---

## How It Works

1. **On first load**, the app detects an empty database and automatically fetches data for 10 patients from the mock API.
2. **Reset button**: Clears all data from the database, fetches fresh data from the API, and refreshes the display.
3. **Add New Data button**: Fetches 10 additional patients from the API, adds them to the existing data, and updates the display.

---

## Project Structure

```
patient-monitoring/
├── docker-compose.yml          # PostgreSQL container
├── prisma/
│   └── schema.prisma           # Database schema
├── src/
│   ├── app/
│   │   ├── api/trpc/[trpc]/    # tRPC API route handler
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Tailwind imports
│   ├── components/
│   │   └── PatientTable.tsx    # Main data table component
│   ├── lib/
│   │   └── trpc.tsx            # tRPC client + provider
│   └── server/
│       ├── db.ts               # Prisma client singleton
│       ├── trpc.ts             # tRPC initialization
│       ├── router.ts           # tRPC router (API endpoints)
│       └── patient-service.ts  # Data fetching & DB operations
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## Database Schema

The application uses two tables:

- **Patient**: Stores patient demographics (client_id, birth date, gender, ethnicity)
- **Record**: Stores time-series lab results (creatine, chloride, fasting glucose, potassium, sodium, total calcium, total protein)

Each patient has many records (one per test date), linked via foreign key with cascade delete.

---

## Optimizations

- **Parallel API fetching**: All patient data is fetched concurrently using `Promise.allSettled`
- **Database indexes**: Indexes on `clientId`, `patientId`, and `dateTesting` for fast queries
- **Cascade deletes**: Foreign key cascade ensures clean data removal
- **Singleton Prisma client**: Prevents connection pool exhaustion during development
- **Batch inserts**: Patient + records created in a single Prisma transaction

---

## One-Command Setup

```bash
npm run setup
```

This runs Docker, waits for PostgreSQL, pushes the schema, and starts the dev server.

---

## Stopping the Application

```bash
docker compose down
```
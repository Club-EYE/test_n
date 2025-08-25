# Node + PostgreSQL Boilerplate

A minimal Express + PostgreSQL starter.

## Features
- Express server with example routes
- PostgreSQL via node-postgres (`pg`)
- Environment configuration via `dotenv`
- Docker Compose for local Postgres

## Requirements
- Node.js 18+
- Docker (optional for local DB)

## Setup
1. Copy env file:

```bash
cp .env.example .env
```

2. (Optional) Start Postgres via Docker:

```bash
docker compose up -d
```

3. Install deps and run dev server:

```bash
npm install
npm run dev
```

Server runs on http://localhost:3000

## Routes
- GET /health -> { status: 'ok' }
- GET / -> welcome message
- GET /api/example -> example JSON

## Database Usage
Use the exported query helper from `src/config/db.js`:

```js
const db = require('./src/config/db');
(async () => {
  const { rows } = await db.query('SELECT NOW()');
  console.log(rows);
})();
```

Adjust `DATABASE_URL` in `.env` as needed.

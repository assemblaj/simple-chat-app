# simple-chat-app 

> Minimal full-stack chat prototype with Express + SQLite (better-sqlite3) and a React + Vite frontend (MUI).

## Stack

* **Backend:** Node/TypeScript, Express, better-sqlite3
* **Frontend:** React (Vite), TypeScript, MUI (@mui/material)
* **DB:** SQLite (file-based)

## Features

* REST endpoints to **post** and **list** messages
* SQLite schema + creation script
* React UI with reducer-based state for fetching/posting

## Project layout

```
simple-chat-app/
  backend/
    scripts/create_database.ts
    src/index.ts
    src/routes/messages.ts
    src/types.ts
    tsconfig.json
  frontend/
    src/
    package.json
    vite.config.ts (implicit via Vite)
```

## Backend

**Install & run**

```bash
cd backend
npm i
npm run build         # or ts-node if you prefer
# create DB file
node dist/scripts/create_database.js
# start API
node dist/src/index.js
# Defaults: PORT=5000, DB_DIR=./db/messages.db
```

**Endpoints**

* `POST /api/messages` → `{ username, message }` → `{ data: {…}, message: "Data received successfully!" }`
* `GET  /api/messages` → `{ messages: [ {id, username, message, created_at}, ... ] }`

Notes:

* DB path can be set with `DB_DIR` env var; default `./db/messages.db`.&#x20;
* Table created by `scripts/create_database.ts` (id, username, message, created\_at).&#x20;

## Frontend

**Install & run**

```bash
cd frontend
npm i
npm run dev       # Vite dev server
```

* Uses React 19 + MUI; see `package.json`.&#x20;
* Local state via reducers for loading/error/messages.&#x20;

## Development notes

* Strict TS configs for both client and server.&#x20;
* Simple, file-based persistence that’s easy to reset.

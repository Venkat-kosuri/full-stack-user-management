Backend – User Management API
=============================

Stack
-----
- Node.js + Express
- PostgreSQL (node-postgres)
- TypeScript

Environment
-----------
Create a PostgreSQL database (e.g. `user_management`) and expose it via the `DATABASE_URL` environment variable. Example for Windows PowerShell:

```
$env:DATABASE_URL = "postgres://postgres:postgres@localhost:5432/user_management"
```

Installation & Scripts
----------------------
```
npm install
npm run dev      # Starts the API on http://localhost:5000
npm run build    # Emits the compiled production build in dist/
npm start        # Runs the compiled build
```

The server boots with schema initialization. If you prefer to run it manually, execute `npm run dev` once or run the SQL stored in `sql/init.sql`.

REST Endpoints
--------------
- `GET /users` – fetch every user ordered by ID
- `GET /users/:id` – fetch a single user
- `POST /users` – create a new user (`{ firstName, lastName, age }`)
- `PUT /users/:id` – overwrite an existing user
- `DELETE /users/:id` – remove a user (returns 204 on success)

Validation & Error Handling
---------------------------
- All payload fields are required and `age` must be `>= 0`.
- Invalid IDs return HTTP 400; missing entities return 404; unhandled errors return 500 with a descriptive message.

Troubleshooting
---------------
- Ensure PostgreSQL is reachable from the backend machine; connection failures are logged on startup.
- Confirm `DATABASE_URL` is set in every shell session before running scripts.
- Health probe available at `GET /health` for smoke tests and monitoring.



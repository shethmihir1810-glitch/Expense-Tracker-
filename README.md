# Personal Expense Tracker (MERN)

## Requirements
- Node.js 20 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run
Terminal 1 (API, port 5000):

    cd backend
    npm install
    cp .env.example .env      # Windows: copy .env.example .env
    npm run dev

Terminal 2 (website, port 5173):

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. For Atlas, set MONGO_URI in backend/.env.

## Structure
- backend/config: database connection
- backend/models: Transaction schema (categories are fixed lists, so no Category model)
- backend/controllers: CRUD, filtering and totals
- backend/routes, backend/server.js: API wiring
- frontend/src/pages: Dashboard, Transactions (also Income and Expenses), Analytics
- frontend/src/components: modal, table, loading state, data hook
- frontend/src/api.js: Fetch helper and categories

## API
| Method | URL | Purpose |
|---|---|---|
| GET | /api/transactions?search=&type=&category=&from=&to=&sort= | List and filter |
| GET | /api/transactions/summary | Totals and chart data |
| POST | /api/transactions | Add |
| PUT | /api/transactions/:id | Edit |
| DELETE | /api/transactions/:id | Delete |

## Manual test checklist
1. Add one income and one expense; check the four dashboard cards.
2. Edit the expense amount; check the balance and charts change.
3. Try search, each filter, a custom date range and both sort orders.
4. Delete a transaction, then refresh the browser; the data should match.

## Limits
There is no login, so everyone using the app shares the same data. Run it locally; do not host it publicly as it is.

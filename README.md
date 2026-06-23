# Canteen Backend

Local Express + TypeScript backend scaffold for the Canteen Food Order System.

Run locally:

```bash
cd canteen-backend
npm install
npm run dev
```

APIs available: health, auth, menu, cart, orders, payments

Notes: Uses simple file-based JSON storage under `data/` for local development. AWS deployment will require swapping repos to DynamoDB/RDS and wiring Lambda handlers.

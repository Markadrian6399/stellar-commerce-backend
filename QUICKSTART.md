# Backend Quick Start

Get the StellarCommerce API running in 5 minutes.

## Prerequisites

- Node.js 20+
- PostgreSQL 14+
- Stellar testnet account

## Steps

### 1. Install

```bash
npm install
```

### 2. Setup Database

Create the database:

```bash
createdb stellarcommerce
```

Or using psql:

```bash
psql -U postgres
CREATE DATABASE stellarcommerce;
\q
```

### 3. Configure

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3001
DATABASE_URL=postgresql://postgres:password@localhost:5432/stellarcommerce
STELLAR_NETWORK=testnet
CONTRACT_ID=CXXXXXXX...
CORS_ORIGIN=http://localhost:3000
```

### 4. Run Migrations

```bash
npm run db:migrate
```

This will create all tables from the schema in `stellar-commerce-contract/db/schema.sql`.

### 5. Start Server

```bash
npm run dev
```

Server runs on http://localhost:3001

### 6. Test

```bash
curl http://localhost:3001/health
```

Should return:

```json
{
  "status": "ok",
  "timestamp": "2026-05-01T...",
  "uptime": 1.234
}
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order
- `GET /api/orders/merchant/:id` - Get merchant orders
- `GET /api/merchants` - List merchants
- `POST /api/merchants` - Create merchant

## Common Issues

### "Database does not exist"

Create it: `createdb stellarcommerce`

### "Connection refused"

Check PostgreSQL is running: `pg_isready`

### "Migration failed"

Ensure the contract repo is cloned at `../stellar-commerce-contract`

## Next Steps

1. Create a merchant via API
2. Test order creation
3. Connect frontend to this API
4. Implement event listener for blockchain sync

See [README.md](./README.md) for full documentation.

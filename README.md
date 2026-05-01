# StellarCommerce Backend API

REST API server for the StellarCommerce escrow payment system. Provides endpoints for order management, merchant data, and Stellar blockchain integration.

## Features

- 📡 **REST API** - Order and merchant management endpoints
- 🗄️ **PostgreSQL Integration** - Persistent storage for orders and merchants
- 🔗 **Stellar Integration** - Monitor on-chain events and sync state
- 📊 **Logging** - Winston-based structured logging
- 🔒 **CORS** - Configurable cross-origin resource sharing
- ⚡ **TypeScript** - Full type safety

## Tech Stack

- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Database**: PostgreSQL 14+
- **Language**: TypeScript
- **Logging**: Winston
- **Blockchain**: Stellar SDK

## Prerequisites

- Node.js 20+
- PostgreSQL 14+
- Stellar testnet account
- Deployed escrow contract

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/stellarcommerce
STELLAR_NETWORK=testnet
CONTRACT_ID=C...
CORS_ORIGIN=http://localhost:3000
```

### 3. Setup Database

Create the database:

```bash
createdb stellarcommerce
```

Run migrations (uses schema from contract repo):

```bash
npm run db:migrate
```

### 4. Start Development Server

```bash
npm run dev
```

Server runs on http://localhost:3001

## API Endpoints

### Health Check

```
GET /health
```

Returns server status and uptime.

### Orders

```
POST   /api/orders                    # Create new order
GET    /api/orders/:id                # Get order by ID
GET    /api/orders/merchant/:id       # Get merchant's orders
GET    /api/orders/buyer/:address     # Get buyer's orders
GET    /api/orders/status/pending     # Get all pending orders
PATCH  /api/orders/:id/status         # Update order status
```

### Merchants

```
POST   /api/merchants                 # Create new merchant
GET    /api/merchants                 # Get all merchants
GET    /api/merchants/:id             # Get merchant by ID
GET    /api/merchants/address/:addr   # Get merchant by Stellar address
```

## API Examples

### Create Order

```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "on_chain_id": "1",
    "merchant_id": "uuid",
    "buyer_address": "G...",
    "token_address": "C...",
    "amount_stroops": "10000000",
    "timeout_at": "2026-05-08T00:00:00Z",
    "tx_hash_pay": "abc123..."
  }'
```

### Get Merchant Orders

```bash
curl http://localhost:3001/api/orders/merchant/uuid
```

### Update Order Status

```bash
curl -X PATCH http://localhost:3001/api/orders/uuid/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "released",
    "txHash": "def456..."
  }'
```

## Project Structure

```
stellar-commerce-backend/
├── src/
│   ├── config/           # Database and app configuration
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Express middleware
│   ├── models/           # Database models
│   ├── routes/           # API route definitions
│   ├── scripts/          # Migration and seed scripts
│   ├── services/         # Business logic
│   ├── utils/            # Helper functions
│   └── index.ts          # App entry point
├── .env.example          # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

## Development

### Build

```bash
npm run build
```

### Run Production

```bash
npm start
```

### Linting

```bash
npm run lint
```

### Testing

```bash
npm test
```

## Database Schema

The backend uses the PostgreSQL schema from the contract repository:

- `merchants` - Merchant accounts and contract addresses
- `orders` - Order records synced from blockchain
- `shipments` - Shipping status tracking
- `ratings` - Merchant ratings and reviews
- `disputes` - Dispute resolution records

See `stellar-commerce-contract/db/schema.sql` for full schema.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | 3001 |
| `NODE_ENV` | Environment (development/production) | development |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `STELLAR_NETWORK` | Stellar network (testnet/mainnet) | testnet |
| `STELLAR_RPC_URL` | Soroban RPC endpoint | - |
| `CONTRACT_ID` | Deployed escrow contract ID | - |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:3000 |
| `LOG_LEVEL` | Logging level (debug/info/warn/error) | info |

## Deployment

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
CMD ["node", "dist/index.js"]
```

### Heroku

```bash
heroku create stellar-commerce-api
heroku addons:create heroku-postgresql:mini
heroku config:set NODE_ENV=production
git push heroku main
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines.

## Security

- Never commit `.env` files
- Use environment variables for secrets
- Validate all user inputs
- Use parameterized queries (SQL injection protection)
- Enable CORS only for trusted origins

## License

MIT

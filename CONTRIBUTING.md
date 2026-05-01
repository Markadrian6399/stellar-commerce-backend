# Contributing to StellarCommerce Backend

Thank you for your interest in contributing!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/stellar-commerce-backend.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`
5. Set up your `.env` file from `.env.example`
6. Run the dev server: `npm run dev`

## Development Guidelines

### Code Style

- **TypeScript**: Use strict typing, avoid `any`
- **Naming Conventions**:
  - Classes: `PascalCase` (e.g., `OrderController`)
  - Functions/variables: `camelCase` (e.g., `createOrder`)
  - Constants: `UPPER_SNAKE_CASE` (e.g., `DATABASE_URL`)
  - Files: `camelCase` (e.g., `orderController.ts`)
- **Async/Await**: Prefer async/await over promises
- **Error Handling**: Always use try/catch blocks
- **Logging**: Use the Winston logger, not console.log

### Project Structure

```
src/
├── config/         # Configuration (database, env)
├── controllers/    # Request handlers (thin layer)
├── models/         # Database models (data access)
├── routes/         # Express route definitions
├── services/       # Business logic (reusable)
├── middleware/     # Express middleware
├── utils/          # Helper functions
└── scripts/        # One-off scripts (migrations, seeds)
```

### Adding a New Endpoint

1. **Create/update model** in `src/models/`
2. **Add controller method** in `src/controllers/`
3. **Define route** in `src/routes/`
4. **Add validation** using express-validator
5. **Write tests** (when test suite is ready)
6. **Update API docs** in README.md

Example:

```typescript
// models/Product.ts
export class ProductModel {
  static async findAll(): Promise<Product[]> {
    return query<Product>("SELECT * FROM products");
  }
}

// controllers/productController.ts
export class ProductController {
  static async getProducts(req: Request, res: Response) {
    try {
      const products = await ProductModel.findAll();
      res.json(products);
    } catch (error) {
      logger.error("Failed to fetch products", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  }
}

// routes/products.ts
import { Router } from "express";
import { ProductController } from "../controllers/productController";

const router = Router();
router.get("/", ProductController.getProducts);
export default router;

// index.ts
import productRoutes from "./routes/products";
app.use("/api/products", productRoutes);
```

### Database Queries

- Use parameterized queries (never string concatenation)
- Use the `query()` helper from `config/database.ts`
- Keep queries in model files, not controllers
- Use transactions for multi-step operations

Good:
```typescript
await query("SELECT * FROM orders WHERE id = $1", [orderId]);
```

Bad:
```typescript
await query(`SELECT * FROM orders WHERE id = '${orderId}'`); // SQL injection!
```

### Error Handling

Always handle errors gracefully:

```typescript
try {
  const result = await someAsyncOperation();
  res.json(result);
} catch (error) {
  logger.error("Operation failed", { error, context });
  res.status(500).json({ error: "User-friendly message" });
}
```

### Logging

Use structured logging with context:

```typescript
logger.info("Order created", { orderId, merchantId, amount });
logger.error("Payment failed", { orderId, error: error.message });
```

Log levels:
- `debug`: Detailed debugging info
- `info`: General informational messages
- `warn`: Warning messages
- `error`: Error messages

## Testing

### Manual Testing

1. Start the server: `npm run dev`
2. Use curl, Postman, or Thunder Client
3. Check logs for errors
4. Verify database state

### Automated Tests (TODO)

```bash
npm test
```

## Pull Request Process

1. **Update documentation** if you change APIs
2. **Test thoroughly** - manual and automated
3. **Run linter**: `npm run lint`
4. **Build successfully**: `npm run build`
5. **Write clear commit messages**:
   ```
   feat: add product listing endpoint
   fix: handle null buyer address in orders
   docs: update API examples in README
   ```
6. **Submit PR** with:
   - Clear description of changes
   - API examples (if adding endpoints)
   - Testing steps
   - Related issue number

## Priority Tasks (Drips Wave)

### 🔥 High Priority

1. **Event Listener Service** - Monitor Stellar contract events and sync to database
2. **Product Management API** - CRUD endpoints for products
3. **Authentication** - JWT-based auth for merchants
4. **Rate Limiting** - Protect against abuse
5. **Webhook System** - Notify frontend of order status changes

### 🚀 Medium Priority

6. **Search & Filtering** - Query orders by date, status, amount
7. **Analytics Endpoints** - Revenue, order trends, merchant stats
8. **Caching Layer** - Redis for frequently accessed data
9. **API Documentation** - Swagger/OpenAPI spec
10. **Monitoring** - Prometheus metrics, health checks

### 💡 Nice to Have

11. **GraphQL API** - Alternative to REST
12. **WebSocket Support** - Real-time order updates
13. **Email Notifications** - Order confirmations, status updates
14. **Admin Dashboard API** - Endpoints for admin panel

## Code Review Guidelines

When reviewing PRs:

- ✅ Code follows style guidelines
- ✅ No console.log statements
- ✅ Error handling is present
- ✅ Database queries are parameterized
- ✅ Logging includes context
- ✅ API responses are consistent
- ✅ No sensitive data in logs
- ✅ Environment variables used for config

## Questions?

- Open a GitHub Discussion
- Join the Stellar Discord
- Tag maintainers in issues

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to StellarCommerce! 🚀

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { checkDbConnection } from './config/database';
import { checkRedisConnection } from './config/redis';
import { errorHandler } from './shared/middleware/error-handler';
import { requestLogger } from './shared/middleware/request-logger';

// ─── Route imports (add as each module is built) ────────────────────────────
import { authRouter } from './modules/auth/auth.routes';
import { distributorRouter } from './modules/distributors/distributor.routes';
import { inventoryRouter } from './modules/inventory/inventory.routes';
import { matchingRouter } from './modules/matching/matching.routes';
import { ruleEngineRouter } from './modules/rule-engine/rule-engine.routes';
import { marketplaceRouter } from './modules/marketplace/marketplace.routes';
import { shipmentRouter } from './modules/shipments/shipment.routes';
import { paymentRouter } from './modules/payments/payment.routes';
import { analyticsRouter } from './modules/analytics/analytics.routes';

const app = express();

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
app.use(requestLogger);

// ─── Routes ─────────────────────────────────────────────────────────────────
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/distributors', distributorRouter);
app.use('/api/v1/inventory', inventoryRouter);
app.use('/api/v1/matches', matchingRouter);
app.use('/api/v1/rules', ruleEngineRouter);
app.use('/api/v1/marketplace', marketplaceRouter);
app.use('/api/v1/shipments', shipmentRouter);
app.use('/api/v1/payments', paymentRouter);
app.use('/api/v1/analytics', analyticsRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok', env: env.NODE_ENV }));

// ─── Global error handler ────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Boot ────────────────────────────────────────────────────────────────────
async function start() {
  await checkDbConnection();
  await checkRedisConnection();
  app.listen(env.API_PORT, () => {
    console.log(`StockSync API running on port ${env.API_PORT}`);
  });
}

start().catch(console.error);

export default app;

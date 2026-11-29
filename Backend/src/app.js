import express from 'express';
import aiMarketingRoutes from './routes/aiMarketing.routes.js';
import groupBuyRoutes from './routes/groupBuy.routes.js';

const app = express();

app.use(express.json());
app.use('/api/ai', aiMarketingRoutes);
app.use('/api/group-buys', groupBuyRoutes);

export default app;

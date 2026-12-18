const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const businessRoutes = require('./routes/business.routes');
const { businessProductsRouter, productsRouter } = require('./routes/product.routes');
const discoveryRoutes = require('./routes/discovery.routes');
const aiMarketingRoutes = require('./routes/aiMarketing.routes');
const groupBuyRoutes = require('./routes/groupBuy.routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'LocalVerse API is healthy' });
});

app.use('/api/auth', authRoutes);
app.use('/api/businesses/:businessId/products', businessProductsRouter);
app.use('/api/businesses', businessRoutes);
app.use('/api/products', productsRouter);
app.use('/api/discovery', discoveryRoutes);
app.use('/api/ai', aiMarketingRoutes);
app.use('/api/group-buys', groupBuyRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;

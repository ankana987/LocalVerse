const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const app = require('./app');
const connectDB = require('./config/db');
const { seedIfEmpty } = require('./utils/seedData');

async function startServer() {
  await connectDB();

  try {
    await seedIfEmpty();
  } catch (seedError) {
    console.error('Seed check warning:', seedError.message);
  }

  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error('Server startup failed:', error.message);
  process.exit(1);
});

import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const { MONGODB_URI, PORT = 5000 } = process.env;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI must be set before starting the backend');
}

await mongoose.connect(MONGODB_URI);
app.listen(PORT, () => {
  console.log(`LocalVerse backend listening on port ${PORT}`);
});

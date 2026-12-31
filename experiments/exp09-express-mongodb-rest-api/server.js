import 'dotenv/config';
import express from 'express';
import { connectDB } from './db.js';
import studentRoutes from './routes/students.js';

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/students', studentRoutes);

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Students REST API running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});

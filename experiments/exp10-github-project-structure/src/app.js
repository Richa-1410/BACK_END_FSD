import express from 'express';
import studentRoutes from './routes/studentRoutes.js';

const app = express();

app.use(express.json());
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));
app.use('/students', studentRoutes);

export default app;

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import crewRequestsRouter from './routes/crewRequests.js';
import applicationsRouter from './routes/applications.js';
import aiRouter from './routes/ai.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', mongodb: mongoose.connection.readyState === 1 });
});

app.use('/api/crew-requests', crewRequestsRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/ai', aiRouter);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vectr');
    console.log('MongoDB connected');
  } catch (err) {
    console.warn('MongoDB not available — API will run but forms may fail until DB is up.');
  }
};

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

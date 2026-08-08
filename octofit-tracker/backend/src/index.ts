import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import apiRouter from './routes';

const app = express();
const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/octofit_db';

// Codespaces-aware API URL support
const CODESPACE_NAME = process.env.CODESPACE_NAME;
const codespaceApiUrl = CODESPACE_NAME ? `https://${CODESPACE_NAME}-8000.app.github.dev` : `http://localhost:${PORT}`;
const computedApiUrl = process.env.API_URL || codespaceApiUrl;
process.env.API_URL = computedApiUrl;

app.use(express.json());
const allowedOrigins = [computedApiUrl, `http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('CORS not allowed'));
  },
  credentials: true
}));

app.get('/', (req, res) => {
  res.send('OctoFit Tracker API');
});

app.use('/api', apiRouter);

mongoose.connect(MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error', err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API URL: ${computedApiUrl}`);
});

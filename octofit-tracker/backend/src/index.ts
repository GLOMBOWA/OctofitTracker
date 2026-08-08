import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import apiRouter from './routes';

const app = express();
const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/octofit_db';

// Codespaces-aware API URL support
const CODESPACE_NAME = process.env.CODESPACE_NAME;
const computedApiUrl = process.env.API_URL || (CODESPACE_NAME ? `https://${CODESPACE_NAME}-8000.githubpreview.dev` : `http://localhost:${PORT}`);
process.env.API_URL = computedApiUrl;

app.use(express.json());
app.use(cors({ origin: computedApiUrl, credentials: true }));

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

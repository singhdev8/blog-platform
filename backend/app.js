import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import postsRouter from './routes/posts.js';
import analyticsRoutes from './routes/analytics.js';
import { createTablesIfNotExist } from './models/postModel.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
  origin: 'http://localhost:5500',  // Frontend URL
  credentials: true,
  optionsSuccessStatus: 200
};

// IMPORTANT: Enable CORS middleware BEFORE any routes
app.use(cors(corsOptions));

// Middleware to parse JSON in all incoming requests
app.use(express.json());

// Now define routes AFTER cors and json middleware
app.use('/api/analytics', analyticsRoutes);
app.use('/api/posts', postsRouter);

// Health check route
app.get('/api/ping', (req, res) => res.json({ status: 'ok' }));

// Start server and create tables
const start = async () => {
  try {
    await createTablesIfNotExist();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Startup error', err);
    process.exit(1);
  }
};

start();

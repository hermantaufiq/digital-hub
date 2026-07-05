import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler, notFoundHandler } from './shared/middleware/errorHandler';
import { API_VERSION } from './constants';

dotenv.config();

const app: Application = express();

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─────────────────────────────────────────────
// Health Check
// ─────────────────────────────────────────────
app.get(`${API_VERSION}/health`, (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Digital Literacy Hub API is running 🚀',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ─────────────────────────────────────────────
// Routes (will be added per feature in Phase 2+)
// ─────────────────────────────────────────────

// ─────────────────────────────────────────────
// 404 & Error Handlers (must be last)
// ─────────────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

import express from 'express';
import cors from 'cors';
import { config } from './config';
import healthRoutes from './routes/health';
import configRoutes from './routes/config';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/health', healthRoutes);
app.use('/config', configRoutes);

// Root endpoint
app.get('/', (_req, res) => {
  res.json({
    message: 'Lawya API - Platform Scaffold',
    version: '0.1.0',
    environment: config.nodeEnv,
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found',
    statusCode: 404,
    timestamp: new Date().toISOString(),
  });
});

// Error handler
interface ErrorWithStatus extends Error {
  status?: number;
}

app.use(
  (
    err: ErrorWithStatus,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error('Error:', err);
    const status = err.status || 500;
    res.status(status).json({
      error: err.name || 'Internal Server Error',
      message: err.message || 'An unexpected error occurred',
      statusCode: status,
      timestamp: new Date().toISOString(),
    });
  }
);

const PORT = config.port;
app.listen(PORT, () => {
  console.log(`✓ API server running on port ${PORT}`);
  console.log(`✓ Environment: ${config.nodeEnv}`);
  console.log(`✓ API URL: ${config.apiUrl}`);
});

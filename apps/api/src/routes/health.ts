import { Router } from 'express';
import type { HealthCheckResponse } from '@lawya/interfaces';
import { config } from '../config';

const router = Router();

router.get('/', (_req, res) => {
  const response: HealthCheckResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '0.1.0',
    environment: config.nodeEnv,
  };
  res.json(response);
});

export default router;

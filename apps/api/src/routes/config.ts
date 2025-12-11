import { Router } from 'express';
import type { AppConfig } from '@lawya/interfaces';
import { config } from '../config';
import { getSupabaseConfig } from '../services/supabase';

const router = Router();

router.get('/', (_req, res) => {
  const appConfig: Partial<AppConfig> = {
    apiUrl: config.apiUrl,
    environment: config.nodeEnv as 'development' | 'production' | 'test',
    supabaseUrl: config.supabaseUrl,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
    wasabiRegion: config.wasabiRegion,
    wasabiEndpoint: config.wasabiEndpoint,
  };
  
  res.json({
    data: appConfig,
    supabase: getSupabaseConfig(),
  });
});

export default router;

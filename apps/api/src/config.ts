import dotenv from 'dotenv';

dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3001', 10),
  apiUrl: process.env.API_URL || 'http://localhost:3001',
  
  // Supabase Configuration
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  supabaseDbUrl: process.env.SUPABASE_DB_URL || '',
  
  // Wasabi S3 Configuration
  wasabiRegion: process.env.WASABI_REGION || 'us-east-1',
  wasabiEndpoint: process.env.WASABI_ENDPOINT || 'https://s3.wasabisys.com',
  wasabiAccessKeyId: process.env.WASABI_ACCESS_KEY_ID || '',
  wasabiSecretAccessKey: process.env.WASABI_SECRET_ACCESS_KEY || '',
  wasabiBucket: process.env.WASABI_BUCKET || '',
};

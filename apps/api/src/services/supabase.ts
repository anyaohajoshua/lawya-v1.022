import axios from 'axios';
import { config } from '../config';

/**
 * Supabase client helper for making authenticated requests to Supabase REST API
 */
export const supabaseClient = axios.create({
  baseURL: `${config.supabaseUrl}/rest/v1`,
  headers: {
    Authorization: `Bearer ${config.supabaseServiceRoleKey}`,
    'Content-Type': 'application/json',
    apikey: config.supabaseServiceRoleKey,
  },
});

/**
 * Execute a PostgreSQL query via Supabase
 */
export const queryDatabase = async (sql: string, params: string[] = []) => {
  try {
    // This is a placeholder for actual database query execution
    // In production, you would use the PostgreSQL connection string directly
    console.log('Executing query:', sql, 'with params:', params);
    return { success: true, data: [] };
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
};

/**
 * Get Supabase configuration
 */
export const getSupabaseConfig = () => {
  return {
    url: config.supabaseUrl,
    hasServiceRoleKey: !!config.supabaseServiceRoleKey,
    hasDbUrl: !!config.supabaseDbUrl,
  };
};

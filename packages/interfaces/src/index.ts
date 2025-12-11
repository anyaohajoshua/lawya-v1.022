// Common configuration interface shared between frontend and backend
export interface AppConfig {
  apiUrl: string;
  environment: 'development' | 'production' | 'test';
  supabaseUrl: string;
  supabaseAnonKey: string;
  wasabiRegion: string;
  wasabiEndpoint: string;
}

// Health check response interface
export interface HealthCheckResponse {
  status: 'ok' | 'error';
  timestamp: string;
  version: string;
  environment: string;
}

// API Error response interface
export interface ApiErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}

// API Success response interface
export interface ApiSuccessResponse<T> {
  data: T;
  timestamp: string;
}

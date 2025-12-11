export interface AppConfig {
    apiUrl: string;
    environment: 'development' | 'production' | 'test';
    supabaseUrl: string;
    supabaseAnonKey: string;
    wasabiRegion: string;
    wasabiEndpoint: string;
}
export interface HealthCheckResponse {
    status: 'ok' | 'error';
    timestamp: string;
    version: string;
    environment: string;
}
export interface ApiErrorResponse {
    error: string;
    message: string;
    statusCode: number;
    timestamp: string;
}
export interface ApiSuccessResponse<T> {
    data: T;
    timestamp: string;
}

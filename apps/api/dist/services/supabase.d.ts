/**
 * Supabase client helper for making authenticated requests to Supabase REST API
 */
export declare const supabaseClient: import("axios").AxiosInstance;
/**
 * Execute a PostgreSQL query via Supabase
 */
export declare const queryDatabase: (sql: string, params?: string[]) => Promise<{
    success: boolean;
    data: never[];
}>;
/**
 * Get Supabase configuration
 */
export declare const getSupabaseConfig: () => {
    url: string;
    hasServiceRoleKey: boolean;
    hasDbUrl: boolean;
};

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSupabaseConfig = exports.queryDatabase = exports.supabaseClient = void 0;
const axios_1 = __importDefault(require("axios"));
const config_1 = require("../config");
/**
 * Supabase client helper for making authenticated requests to Supabase REST API
 */
exports.supabaseClient = axios_1.default.create({
    baseURL: `${config_1.config.supabaseUrl}/rest/v1`,
    headers: {
        Authorization: `Bearer ${config_1.config.supabaseServiceRoleKey}`,
        'Content-Type': 'application/json',
        apikey: config_1.config.supabaseServiceRoleKey,
    },
});
/**
 * Execute a PostgreSQL query via Supabase
 */
const queryDatabase = async (sql, params = []) => {
    try {
        // This is a placeholder for actual database query execution
        // In production, you would use the PostgreSQL connection string directly
        console.log('Executing query:', sql, 'with params:', params);
        return { success: true, data: [] };
    }
    catch (error) {
        console.error('Database query error:', error);
        throw error;
    }
};
exports.queryDatabase = queryDatabase;
/**
 * Get Supabase configuration
 */
const getSupabaseConfig = () => {
    return {
        url: config_1.config.supabaseUrl,
        hasServiceRoleKey: !!config_1.config.supabaseServiceRoleKey,
        hasDbUrl: !!config_1.config.supabaseDbUrl,
    };
};
exports.getSupabaseConfig = getSupabaseConfig;

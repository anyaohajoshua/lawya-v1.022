"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const config_1 = require("../config");
const supabase_1 = require("../services/supabase");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    const appConfig = {
        apiUrl: config_1.config.apiUrl,
        environment: config_1.config.nodeEnv,
        supabaseUrl: config_1.config.supabaseUrl,
        supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
        wasabiRegion: config_1.config.wasabiRegion,
        wasabiEndpoint: config_1.config.wasabiEndpoint,
    };
    res.json({
        data: appConfig,
        supabase: (0, supabase_1.getSupabaseConfig)(),
    });
});
exports.default = router;

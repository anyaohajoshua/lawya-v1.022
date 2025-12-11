"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const config_1 = require("../config");
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    const response = {
        status: 'ok',
        timestamp: new Date().toISOString(),
        version: '0.1.0',
        environment: config_1.config.nodeEnv,
    };
    res.json(response);
});
exports.default = router;

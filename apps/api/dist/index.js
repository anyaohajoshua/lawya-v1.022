"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const config_1 = require("./config");
const health_1 = __importDefault(require("./routes/health"));
const config_2 = __importDefault(require("./routes/config"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/health', health_1.default);
app.use('/config', config_2.default);
// Root endpoint
app.get('/', (_req, res) => {
    res.json({
        message: 'Lawya API - Platform Scaffold',
        version: '0.1.0',
        environment: config_1.config.nodeEnv,
    });
});
// 404 handler
app.use((_req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested resource was not found',
        statusCode: 404,
        timestamp: new Date().toISOString(),
    });
});
app.use((err, _req, res, _next) => {
    console.error('Error:', err);
    const status = err.status || 500;
    res.status(status).json({
        error: err.name || 'Internal Server Error',
        message: err.message || 'An unexpected error occurred',
        statusCode: status,
        timestamp: new Date().toISOString(),
    });
});
const PORT = config_1.config.port;
app.listen(PORT, () => {
    console.log(`✓ API server running on port ${PORT}`);
    console.log(`✓ Environment: ${config_1.config.nodeEnv}`);
    console.log(`✓ API URL: ${config_1.config.apiUrl}`);
});

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.wasabiClient = void 0;
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const config_1 = require("../config");
// Configure AWS SDK for Wasabi S3 compatibility
const s3 = new aws_sdk_1.default.S3({
    endpoint: config_1.config.wasabiEndpoint,
    s3ForcePathStyle: true,
    accessKeyId: config_1.config.wasabiAccessKeyId,
    secretAccessKey: config_1.config.wasabiSecretAccessKey,
    region: config_1.config.wasabiRegion,
});
exports.wasabiClient = {
    /**
     * Upload a file to Wasabi S3
     */
    uploadFile: async (fileKey, fileContent, contentType = 'application/octet-stream') => {
        try {
            const params = {
                Bucket: config_1.config.wasabiBucket,
                Key: fileKey,
                Body: fileContent,
                ContentType: contentType,
            };
            const result = await s3.upload(params).promise();
            return {
                success: true,
                url: result.Location,
                key: result.Key,
            };
        }
        catch (error) {
            console.error('Wasabi upload error:', error);
            throw error;
        }
    },
    /**
     * Get a file from Wasabi S3
     */
    getFile: async (fileKey) => {
        try {
            const params = {
                Bucket: config_1.config.wasabiBucket,
                Key: fileKey,
            };
            const result = await s3.getObject(params).promise();
            return {
                success: true,
                data: result.Body,
                contentType: result.ContentType,
            };
        }
        catch (error) {
            console.error('Wasabi get file error:', error);
            throw error;
        }
    },
    /**
     * Delete a file from Wasabi S3
     */
    deleteFile: async (fileKey) => {
        try {
            const params = {
                Bucket: config_1.config.wasabiBucket,
                Key: fileKey,
            };
            await s3.deleteObject(params).promise();
            return { success: true };
        }
        catch (error) {
            console.error('Wasabi delete file error:', error);
            throw error;
        }
    },
    /**
     * List files in a Wasabi S3 bucket
     */
    listFiles: async (prefix = '') => {
        try {
            const params = {
                Bucket: config_1.config.wasabiBucket,
                Prefix: prefix,
            };
            const result = await s3.listObjectsV2(params).promise();
            return {
                success: true,
                files: result.Contents || [],
            };
        }
        catch (error) {
            console.error('Wasabi list files error:', error);
            throw error;
        }
    },
};

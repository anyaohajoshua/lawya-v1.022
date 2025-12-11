import AWS from 'aws-sdk';
import { config } from '../config';

// Configure AWS SDK for Wasabi S3 compatibility
const s3 = new AWS.S3({
  endpoint: config.wasabiEndpoint,
  s3ForcePathStyle: true,
  accessKeyId: config.wasabiAccessKeyId,
  secretAccessKey: config.wasabiSecretAccessKey,
  region: config.wasabiRegion,
});

export const wasabiClient = {
  /**
   * Upload a file to Wasabi S3
   */
  uploadFile: async (
    fileKey: string,
    fileContent: Buffer | string,
    contentType: string = 'application/octet-stream'
  ) => {
    try {
      const params = {
        Bucket: config.wasabiBucket,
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
    } catch (error) {
      console.error('Wasabi upload error:', error);
      throw error;
    }
  },

  /**
   * Get a file from Wasabi S3
   */
  getFile: async (fileKey: string) => {
    try {
      const params = {
        Bucket: config.wasabiBucket,
        Key: fileKey,
      };

      const result = await s3.getObject(params).promise();
      return {
        success: true,
        data: result.Body,
        contentType: result.ContentType,
      };
    } catch (error) {
      console.error('Wasabi get file error:', error);
      throw error;
    }
  },

  /**
   * Delete a file from Wasabi S3
   */
  deleteFile: async (fileKey: string) => {
    try {
      const params = {
        Bucket: config.wasabiBucket,
        Key: fileKey,
      };

      await s3.deleteObject(params).promise();
      return { success: true };
    } catch (error) {
      console.error('Wasabi delete file error:', error);
      throw error;
    }
  },

  /**
   * List files in a Wasabi S3 bucket
   */
  listFiles: async (prefix: string = '') => {
    try {
      const params = {
        Bucket: config.wasabiBucket,
        Prefix: prefix,
      };

      const result = await s3.listObjectsV2(params).promise();
      return {
        success: true,
        files: result.Contents || [],
      };
    } catch (error) {
      console.error('Wasabi list files error:', error);
      throw error;
    }
  },
};

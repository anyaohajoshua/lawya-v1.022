import AWS from 'aws-sdk';
export declare const wasabiClient: {
    /**
     * Upload a file to Wasabi S3
     */
    uploadFile: (fileKey: string, fileContent: Buffer | string, contentType?: string) => Promise<{
        success: boolean;
        url: string;
        key: string;
    }>;
    /**
     * Get a file from Wasabi S3
     */
    getFile: (fileKey: string) => Promise<{
        success: boolean;
        data: AWS.S3.Body | undefined;
        contentType: string | undefined;
    }>;
    /**
     * Delete a file from Wasabi S3
     */
    deleteFile: (fileKey: string) => Promise<{
        success: boolean;
    }>;
    /**
     * List files in a Wasabi S3 bucket
     */
    listFiles: (prefix?: string) => Promise<{
        success: boolean;
        files: AWS.S3.ObjectList;
    }>;
};

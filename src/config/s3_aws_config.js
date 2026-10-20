import "server-only";
import { S3Client } from "@aws-sdk/client-s3";

export const s3 = new S3Client({
    region: process.env.S3_REGION,
    credentials: {
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
        accessKeyId: process.env.S3_ACCESS_KEY_ID,
    }
})

export const storageBucket = process.env.S3_BUCKET_NAME;
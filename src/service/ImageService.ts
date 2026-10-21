import { s3, storageBucket } from "@/config/s3_aws_config";
import { CreateImageSchemaType} from "@/schemas/image-schema";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextResponse } from "next/server";
import { File } from "zod/v4/core";

type ReturnURLResponse = {
    presignedURL: string;
    id: string;
}

export const imageService = {
    
    async createSignedUrl(data: CreateImageSchemaType): Promise<ReturnURLResponse> {
        const id = crypto.randomUUID();
        const key = `images/${data.id}/${id}`;
        const command = new PutObjectCommand({
           Bucket: storageBucket,
           Key: key,
           ContentType: data.filetype,
           ContentLength: data.size,
        });

        try{
            const presignedURL = await getSignedUrl(s3, command, {
            expiresIn: 300
            });

            return {
                presignedURL: presignedURL,
                id: id, 
            };

        } catch(error){
            throw new Error("Failed to create upload url") 
        }
    },


    async uploadImageToCloud(id: string, buffer: Buffer, type: string, imageID: string): Promise<void> {
        const fileExtension = type.split("/")[1];
        const key = `images/${imageID}/${id}.${fileExtension}` 
        const command = new PutObjectCommand({
           Bucket: storageBucket,
           Key: key,
           Body: buffer,
           ContentType: type, 
        });

        try{
            await s3.send(command);
        } catch(error){
            throw new Error("Failed to upload Image to cloud") 
        }
        
    },


}
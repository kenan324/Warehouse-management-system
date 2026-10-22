import { db } from "@/config/firebase";
import { s3, storageBucket } from "@/config/s3_aws_config";
import { CreateImageSchemaType} from "@/schemas/image-schema";
import { UploadImageFileInputType } from "@/type/image-types";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { doc, setDoc } from "firebase/firestore";


type uploadImageType = {
    id: string, 
    Buffer: Buffer, 
    type: string, 
    imageID: string
}

const COLLECTION = "/images";

export const imageService = {
    
    async createSignedUrl(data: CreateImageSchemaType): Promise<string> {

        const key = `images/${data.imagesID}/${data.id}`;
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

            return presignedURL;

        } catch(error){
            throw new Error("Failed to create upload url") 
        }
    },


    async uploadImageToCloud(data :uploadImageType): Promise<void> {
        const fileExtension = data.type.split("/")[1];
        const key = `images/${data.imageID}/${data.id}.${fileExtension}` 
        const command = new PutObjectCommand({
           Bucket: storageBucket,
           Key: key,
           Body: data.Buffer,
           ContentType: data.type, 
        });

        try{
            await s3.send(command);
        } catch(error){
            throw new Error("Failed to upload Image to cloud") 
        }
        
    },


    async create(data: UploadImageFileInputType[], id: string): Promise<void> {
        try {
            await setDoc(doc(db, COLLECTION, id), {
                data : data
            });
        } catch (error) {
            throw error;
        }
    },

}
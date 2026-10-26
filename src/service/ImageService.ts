import { db } from "@/config/firebase";
import { s3, storageBucket } from "@/config/s3_aws_config";
import { CreateImageSchemaType} from "@/schemas/image-schema";
import { UploadImageFileInputType } from "@/type/image-types";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { doc, setDoc } from "firebase/firestore";


const COLLECTION = "/images";

export const imageService = {
    
    async createSignedUrl(data: CreateImageSchemaType, key: string): Promise<string> {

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



    async create(data: UploadImageFileInputType[], imagesID: string): Promise<void> {
        try {
            await setDoc(doc(db, COLLECTION, imagesID), {
                data : data
            });
        } catch (error) {
            throw error;
        }
    },

}
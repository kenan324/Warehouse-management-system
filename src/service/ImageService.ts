import { db } from "@/config/firebase";
import { s3, storageBucket } from "@/config/s3_aws_config";
import { CreateImageSchemaType} from "@/schemas/image-schema";
import { ImageFile, UploadImageFileInputType } from "@/type/image-types";
import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { doc, getDoc, setDoc } from "firebase/firestore";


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

    async getImagesById(id: string | undefined): Promise<ImageFile[] | null>{

        if(!id) return null;

        const docSnap = await getDoc(doc(db,COLLECTION,id));

        if(!docSnap.exists()) throw new Error("Document not found")

        const docData = docSnap.data();
        //get array from data: array 
        const imageMetadata: ImageFile[] = docData?.data ?? []; 

        const result = await Promise.allSettled(
            imageMetadata.map( async(image) => {

                const command = new GetObjectCommand({
                    Bucket: storageBucket,
                    Key: image.key,
                });
                const signedURL = await getSignedUrl(s3, command, {
                expiresIn: 3600
                });

                return { ...image, previewURL: signedURL}
            })
        );

        const err = result.filter((r) => r.status === "rejected");

        if (err.length > 0){
            console.log(`${err.length} failed`, err);
        }

        const images = result.flatMap((r) => 
        r.status === "fulfilled" ? [r.value] : []);

        return images;
    }

}
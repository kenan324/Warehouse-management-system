import { db } from "@/config/firebase";
import { s3, storageBucket } from "@/config/s3_aws_config";
import { CreateImageSchemaType} from "@/schemas/image-schema";
import { DeleteImageFileInputType, ImageFile, UpdateImageFileInputType, UploadImageFileInputType } from "@/type/image-types";
import { DeleteObjectCommand, DeleteObjectsCommand, GetObjectCommand, ListObjectsV2Command, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { arrayRemove, deleteDoc, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";


const COLLECTION = "/images";

export const imageService = {

    //s3
    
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

    async deleteKeys(keys: string[]): Promise<void> {
        try {
            const command = new DeleteObjectsCommand({
                Bucket: storageBucket,
                Delete: {
                    Objects: keys.map((key) => ({
                        Key: key,
                    })),
                    Quiet: false,
                },
            });

            await s3.send(command);
        } catch (error) {
            throw new Error(
                "failed to delete object s3 ", 
                { cause:error }
            )
        }
    },

    async deleteImages(id: string): Promise<void> {
        if (!id) return;
        
        const Prefix = `images/${id}/`
        try {
            let Token: string | undefined;
            do {
                const list = await s3.send(
                    new ListObjectsV2Command({
                        Bucket: storageBucket,
                        Prefix: Prefix,
                        ContinuationToken: Token
                    })
                );

                const objects = list.Contents ?? [];
                
                if (objects.length > 0){
                    await s3.send(
                        new DeleteObjectsCommand({
                            Bucket: storageBucket,
                            Delete: {
                                Objects: objects?.map((o) => ({ Key: o.Key! })),
                                Quiet: false,
                            }
                        })
                    )
                }
                
            } while (Token);

            await deleteDoc(doc(db, COLLECTION, id));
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
    },


    //firestore

    async create(data: UploadImageFileInputType[], imagesID: string): Promise<void> {
        try {
            await setDoc(doc(db, COLLECTION, imagesID), {
                data : data
            });
        } catch (error) {
            throw error;
        }
    },

    async update(data: UpdateImageFileInputType[], imagesID: string): Promise<void> {
         try {
            await updateDoc(doc(db,COLLECTION, imagesID), {
                data: data,
            });
        } catch (error) {
            throw error;
        }
    },

    async getById(id: string): Promise<ImageFile[]> {
        try {
            const docSnap = await getDoc(doc(db,COLLECTION,id));

            if(!docSnap.exists()) throw new Error("Document not found")

            const docData = docSnap.data();
            //get array from data: array 
            const imageMetadata: ImageFile[] = docData?.data ?? []; 

            return imageMetadata;
        } catch (error) {
             throw error; 
        }

    },

    async delete(data: DeleteImageFileInputType[], imagesID: string): Promise<void> {
        try {
            console.log(data);
            await updateDoc(doc(db, `${COLLECTION}/${imagesID}`),
                {data: arrayRemove(...data)
            })
        } catch (error) {
            throw error;
        }
    },
}
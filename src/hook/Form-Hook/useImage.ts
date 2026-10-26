import { ImageFile } from "@/type/image-types";
import { useCallback, useState } from "react";

export function useImage() {


    const [arrayOfImages, setArrayOfImages] = useState<ImageFile[]>([])
    const handleImageChange = useCallback((images: ImageFile[]) => {
        setArrayOfImages(images);
    }, [])

    async function generatePresignedURL(image: ImageFile, productImagesID: string){
       
        const responsePresignedURL = await fetch("api/products/image", {
            method: 'PUT',
            body: JSON.stringify({
                imagesID: productImagesID,
                id: image.id,
                name: image.File.name,
                filetype: image.File.type,
                size: image.File.size,
            }),   
        });
        const { key, presignedUrl, error } = await responsePresignedURL.json(); 

        if (!responsePresignedURL.ok){
            throw new Error (error);
        }
        
        return {
            presignedUrl,
            key
        };
    }

    async function uploadImage(file: File ,presignedURL: string) {

        const responseUploadImage = await fetch(presignedURL, {
            method: 'PUT',
            headers: {
                "Content-type": file.type,
            },
            body: file,
        });

        if (!responseUploadImage.ok){
            // add response api to find the error reference
            const error = await responseUploadImage.text(); 
            throw new Error (`${responseUploadImage.status} : ${error}`);
        }
    }

    return{
        arrayOfImages,
        setArrayOfImages,
        uploadImage,
        generatePresignedURL,
        handleImageChange,
    }
}

    
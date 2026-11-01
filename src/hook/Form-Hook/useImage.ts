import { DeleteImageFileInputType, ImageFile } from "@/type/image-types";
import { useCallback, useState } from "react";

export function useImage() {


    const [arrayOfImages, setArrayOfImages] = useState<ImageFile[]>([])
    const handleImageChange = useCallback((images: ImageFile[]) => {
        setArrayOfImages(images);
    }, [])

    async function generatePresignedURL(image: ImageFile, key: string){
       
        const responsePresignedURL = await fetch("/api/products/image", {
            method: 'PUT',
            body: JSON.stringify({
                key: key,
                id: image.id,
                name: image.name,
                filetype: image.type,
                size: image.size,
            }),   
        });
        const {presignedUrl, error } = await responsePresignedURL.json(); 

        if (!responsePresignedURL.ok){
            throw new Error (error);
        }
        
        return {
            presignedUrl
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

    async function deleteImages(images: ImageFile[], imagesID: string) {

        // parse only images with existing key in database 
        const parseExistingKey: DeleteImageFileInputType[] = 
            images.filter((img) => img.key).map(({ previewURL, File, ...img}) => img);

        if(parseExistingKey.length === 0) return;

        const responsePresignedURL = await fetch("/api/products/image", {
            method: 'DELETE',
            body: JSON.stringify({
                images: parseExistingKey,
                imagesID: imagesID,
            }),   
        });
        const { error } = await responsePresignedURL.json(); 

        if (!responsePresignedURL.ok){
            throw new Error (error);
        }
    }

    async function fetchKey(id: string) {
        
        const responseFetchImagesById = await fetch(`/api/products/image?id=${encodeURIComponent(id)}`);
        const {images, error }: {images: ImageFile[], error?: string } = await responseFetchImagesById.json(); 

        if (!responseFetchImagesById.ok){
            throw new Error (error);
        }
        const keys = images.map((img) => img.key);

        return {
            keys
        };

    }

    return{
        arrayOfImages,
        setArrayOfImages,
        uploadImage,
        generatePresignedURL,
        handleImageChange,
        deleteImages,
        fetchKey,
    }
}

    
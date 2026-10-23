import { ImageFile } from "@/type/image-types";
import { useCallback, useState } from "react";

export function useImage() {


    const [arrayOfImages, setArrayOfImages] = useState<ImageFile[]>([])
    const handleImageChange = useCallback((images: ImageFile[]) => {
        if(!images.length) return;
        setArrayOfImages(images);
    }, [])

    async function generatePresignedURL(file: File, id: string, productImagesID: string){
       
        const responsePresignedURL = await fetch("api/products/image", {
            method: 'PUT',
            body: JSON.stringify({
                imagesID: productImagesID,
                id: id,
                name: file.name,
                filetype: file.type,
                size: file.size,
            }),   
        });
        const { key, error } = await responsePresignedURL.json(); 

        if (!responsePresignedURL.ok){
            throw new Error (error);
        }
        
        return key;
    }

    async function uploadImage(file: File ,id:  string, imageID: string) {

        const formdata =  new FormData();
        formdata.append("file", file);
        formdata.append("id", id);
        formdata.append("imageID", imageID)

        const responseUploadImage = await fetch("api/products/image", {
            method: 'POST',
            body: formdata
        });
        const { error } = await responseUploadImage.json(); 

        if (!responseUploadImage.ok){
            throw new Error (error);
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

    
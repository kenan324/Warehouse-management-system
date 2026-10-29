import { ImageFile } from "@/type/image-types";
import { useCallback } from "react";

interface useDropzoneHookProp{
    images: ImageFile[];
    setImages: React.Dispatch<React.SetStateAction<ImageFile[]>>;
}

export function useDropzoneHook ({
    images,
    setImages
}: useDropzoneHookProp) {

    const createImageObject =  useCallback( (acceptedFiles: File[]) => {
            if (acceptedFiles.length) {
                
                const imageFile: ImageFile[] = acceptedFiles.map((file) => ({
                    id: crypto.randomUUID(),
                    File: file,
                    name: file.name,
                    type: file.type,
                    size: file.size,
                    previewURL: URL.createObjectURL(file),
                }))

                setImages((prev) => [...imageFile, ...prev ])

                return () => images.forEach((file) => URL.revokeObjectURL(file.previewURL!));
            }
        },
    [setImages]
    ) 
    

    return{
        createImageObject,
    }
} 
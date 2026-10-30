"use server"

import { createItemSchema, itemSchema, updateItemSchema } from "@/schemas/item-schema";
import { itemService } from "@/service/ItemService";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ActionResult } from "next/dist/shared/lib/app-router-types";
import { UpdateImageFileInputType, UploadImageFileInputType } from "@/type/image-types";
import { imageService } from "@/service/ImageService";


const trim = (val: FormDataEntryValue | null)
 :string | undefined => {
    if (typeof val !== "string")
        return undefined;

    return val.trim() === '' ? undefined : val; 
};

// this function is used for filtering undefined values that
// user enters
const parse = <T>(val: FormDataEntryValue[]) => {
    return val
        .filter((val): val is string => typeof val === "string")
        .map((val) => JSON.parse(val) as T)
}
// filters away a string form formdata and parse remaining 
// JSON string
function filterUndefinedValues<T extends Record<string, any>>(
    obj: T
): Record<string, any> { 
    return Object.fromEntries(
        Object.entries(obj)
        .map(
            ([key, value]) => 
            {
                if (value && typeof value === "object")
                    // returns value inside the object 
                    value = filterUndefinedValues(value);

                return [key, value];
            })
        .filter(
            ([,value]) => 
                value !== undefined && 
                // this filters inside the object
                // checks if the value is empty  
                !(typeof value && Object.keys(value).length === 0)
        )
    ) as Partial<T>
}

function getFormData (formData: FormData) {
        return filterUndefinedValues({

            name: formData.get('name') as string,
            sku: formData.get('sku') as string,
            unit: formData.get('unit') as string,
            itemMasterStatus: formData.get('itemMasterStatus') as string,
            code: {
                upc: trim(formData.get('upc') as string),
                ean: trim(formData.get('ean') as string),
            },
            
            productInfo: {
                vendor: trim(formData.get('vendor') as string),
                brand: trim(formData.get('brand') as string),
                description: trim(formData.get('description') as string),
                imagesID: trim(formData.get('imagesID') as string),
            },
            
            physicalInfo: {
                dimension: trim(formData.get('dimension') as string),
                weight: trim(formData.get('weight') as string),
            },
    });
}



export async function submitActionFrom(
    previousState: ActionResult,
    formData: FormData, 
): Promise<ActionResult> {
    
    const data = getFormData(formData);
    const images = parse<UploadImageFileInputType>(formData.getAll("images"));

    const parsed = createItemSchema.safeParse(data);
    if(!parsed.success){
        return {
            success: false,
            error: "Input invalid",
            fieldErrors: parsed.error.flatten().fieldErrors,
        }
    }
    const imagesID = parsed.data.productInfo?.imagesID;
    if (!imagesID){
        return {
            success: false,
            error: "Input invalid"
        }
    }
   
    try {
        await itemService.create(parsed.data);
        await imageService.create(images, imagesID);
    } catch (err){
        return{
            success: false,
            error: "Cannot create new item",
        } 
    };      
    revalidatePath('/items');
    redirect('/stock')
}

export async function updateActionFrom(
    id: string,
    previousState: ActionResult,
    formData: FormData, 
): Promise<ActionResult> {
        
    const data = getFormData(formData);
    const images = parse<UpdateImageFileInputType>(formData.getAll("images"));

    console.log(images)
    
    const parsed = updateItemSchema.safeParse(data);
    
    if(!parsed.success){
        return {
            success: false,
            error: "Input invalid",
            fieldErrors: parsed.error.flatten().fieldErrors,
        }
    }

    const imagesID = parsed.data.productInfo?.imagesID;
    if (!imagesID){
        return {
            success: false,
            error: "Input invalid"
        }
    }

    try {
        await itemService.update(parsed.data , id);
        await imageService.update(images, imagesID);
    } catch (err){
        return{
            success: false,
            error: "Cannot update item",
        } 
    };
    revalidatePath('/items');
    redirect('/stock');
}

export async function deleteItem(
    id: string,
    imagesID: string,
): Promise<ActionResult> {

    try {
        const exist =  await itemService.itemExist(id)
        if (!exist){
            return{
                success: false,
                error: "Id does not exist",
            } 
        }
        await itemService.delete(id);

        await imageService.deleteImages(imagesID);

        revalidatePath('/items');    
        return {success: true};
    } catch (error) {
        return{
            success: false,
            error: "Failed to delete item",
        } 
    };
}
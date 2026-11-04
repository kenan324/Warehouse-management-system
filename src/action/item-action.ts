"use server"

import { ActionResult, createItemSchema, itemSchema, updateItemSchema } from "@/schemas/item-schema";
import { itemService } from "@/service/ItemService";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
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
                // will keep null in object 
                if (value !==null && typeof value === "object")
                    // returns value inside the object 
                    value = filterUndefinedValues(value);

                return [key, value];
            })
        .filter(
            ([,value]) => 
                value !== undefined && 
                // this filters inside the object
                // checks if the value is empty  
                !(
                    value !== null &&
                    typeof value === "object" && 
                    Object.keys(value).length === 0
                )
        )
    ) as Partial<T>
}

function getFormData (formData: FormData) {
        return filterUndefinedValues({

            name: formData.get('name') as string,
            sku: formData.get('sku') as string,
            unit: formData.get('unit') as string,
            itemMasterStatus: formData.get('itemMasterStatus') as string,
            createdAt: undefined,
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

            pricingInfo: {
                sellingPrice:Number( formData.get('sellingPrice')) || undefined,
                costPrice: Number(formData.get('costPrice')) || undefined,
            },

            inventoryInfo: {
                inventoryLevel: Number( formData.get('inventoryLevel')) || undefined,
                reorderPoint: Number( formData.get('reorderPoint')) || undefined,
                managementMethod: trim(formData.get('IMM') as string),
                warehouse: trim(formData.get('warehouse') as string),
                location: trim(formData.get('location') as string),
            }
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

    try {
        await itemService.create(parsed.data);

        if(imagesID && images){
            await imageService.create(images, imagesID);
        }

        return { success: true}
    } catch (err){
        return{
            success: false,
            error: "Cannot create new item",
        } 
    };      
}

export async function updateActionFrom(
    id: string,
    previousState: ActionResult,
    formData: FormData, 
): Promise<ActionResult> {
        
    const data = getFormData(formData);
    const images = parse<UpdateImageFileInputType>(formData.getAll("images"));

    const parsed = updateItemSchema.safeParse(data);
    
    if(!parsed.success){
        return {
            success: false,
            error: "Input invalid",
            fieldErrors: parsed.error.flatten().fieldErrors,
        }
    }

    const imagesID = parsed.data.productInfo?.imagesID;

    try {
        await itemService.update(parsed.data , id);

        if(imagesID && images){
        await imageService.update(images, imagesID);
        }
        return { success: true}
    } catch (err){
        return{
            success: false,
            error: "Cannot update item",
        } 
    };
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
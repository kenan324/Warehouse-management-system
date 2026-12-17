"use server"

import { ActionResult, createInboundOrderSchema } from "@/schemas/inboundOrder-schema";
import { inboundOrderService } from "@/service/inboundOrder";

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

            id: formData.get('inboundOrder') as string,
            purchaseOrderid: formData.get('purchaseOrder') as string,
            date: formData.get('receivedDate') as string,
            createdAt: undefined,
    });
}

export async function submitInboundOrderAction(
    previousState: ActionResult,
    formData: FormData, 
): Promise<ActionResult> {
    
    const data = getFormData(formData);

    const parsed = createInboundOrderSchema.safeParse(data);

    if(!parsed.success){
        return {
            success: false,
            error: "Input invalid",
            fieldErrors: parsed.error.flatten().fieldErrors,
        }
    }

    try {
        inboundOrderService.create(parsed.data);
        return { success: true}
    } catch (err){
        return{
            success: false,
            error: "Cannot create new inbound order",
        } 
    };      
}

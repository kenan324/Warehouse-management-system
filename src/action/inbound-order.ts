"use server"

import { ActionResult, createInboundOrderSchema } from "@/schemas/inboundOrder-schema";
import { inboundOrderService } from "@/service/inboundOrder";
import { filterUndefinedValues } from "@/utils/action-form/action-formUtils";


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

import { z } from "zod"

export const inboundOrderSchema = z.object({
    id: z.string(),
    date: z.coerce.date(),
    purchaseOrderid: z.string(),
    createdAt: z.date().optional(),
});


export const createInboundOrderSchema = inboundOrderSchema;

export type InboundOrderSchemaType = z.Infer<typeof inboundOrderSchema>;
export type CreateInboundOrderSchemaType = z.Infer<typeof createInboundOrderSchema>; // the id is already generated

type FieldErrors = Partial<Record<keyof CreateInboundOrderSchemaType, string[]>>;

export type ActionResult = {
    success: boolean,
    error?: string,
    fieldErrors?: FieldErrors
}

export const initialInboundOrderState: ActionResult = {
    success: false,
    error: "",
    fieldErrors: {},
}
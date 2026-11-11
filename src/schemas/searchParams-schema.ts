import z, { maxSize, string } from "zod"

const ACCEPTED_SORT_QUERY = [
    "code.upc",
    "code.ean",
    "pricingInfo.sellingPrice",
    "itemMasterStatus",
    "unit",
    "inventoryInfo.inventoryLevel",
    "sku",
    "name",
    "createdAt"
] as const

export const searchQuerySchema = z.object({
    page: z.coerce.number().min(1).default(1),
    order: z.enum(["asc", "desc"]).default("desc"),
    sort: z.enum(ACCEPTED_SORT_QUERY).default("createdAt"),
    q: z.string().max(100).default("*")
    ///.transform((v) => v || "*"), // commented because of forever loop 
})
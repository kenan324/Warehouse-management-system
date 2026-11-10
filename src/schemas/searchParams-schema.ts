import z from "zod"

const ACCEPTED_SORT_QUERY = [
    "upc",
    "enm",
    "sellingPrice",
    "itemMasterStatus",
    "unit",
    "inventoryLevel",
    "sku",
    "name",
    "createdAt"
] as const

export const searchQuerySchema = z.object({
    page: z.coerce.number().min(1).default(1),
    order: z.enum(["asc", "desc"]).default("desc"),
    sort: z.enum(ACCEPTED_SORT_QUERY).default("createdAt"),
})
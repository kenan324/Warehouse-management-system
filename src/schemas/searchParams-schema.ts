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
    page: z.number().min(1),
    order: z.enum(["asc", "desc"]),
    sort: z.enum(ACCEPTED_SORT_QUERY),
})
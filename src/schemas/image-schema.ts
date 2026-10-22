import {TOTAL_SIZE_OF_IMAGES_BYTES } from "@/constants/global"
import z from "zod"

const ACCEPTED_IMAGE_TYPE = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp"
] as const

export const imageSchema = z.object({
    imagesID: z.string().min(1),
    id: z.string().min(1),
    name: z.string().min(1),
    filetype: z.enum(ACCEPTED_IMAGE_TYPE),
    size: z.number().max(TOTAL_SIZE_OF_IMAGES_BYTES),
})

export type ImageSchemaType = z.Infer<typeof imageSchema>
export type CreateImageSchemaType = z.Infer<typeof imageSchema>
export type UpdateImageSchemaType = z.Infer<typeof imageSchema>
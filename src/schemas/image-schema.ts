import {TOTAL_SIZE_OF_IMAGES_BYTES } from "@/constants/global"
import z, { size } from "zod"

const ACCEPTED_IMAGE_TYPE = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp"
]

export const imageSchema = z.object({
    name: z.string().min(1),
    filetype: z.enum(ACCEPTED_IMAGE_TYPE),
    size: z.number().max(TOTAL_SIZE_OF_IMAGES_BYTES),
})
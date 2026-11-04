import { Timestamp } from "firebase/firestore";


export interface Item {
    id: string;
    name: string;
    sku: string;
    unit: string;
    itemMasterStatus: string;
    createdAt: Date;

    code?: {
        upc?: string | undefined,
        ean?: string | undefined,
    },
    productInfo?: {
        vendor?: string | undefined,
        brand?: string | undefined,
        description?: string | undefined,
        imagesID?: string | undefined,
    },
    physicalInfo?: {
        dimension?: string | undefined,
        weight?: string | undefined,
    },
    pricingInfo?: {
        sellingPrice?: number;
        costPrice?: number;
    },
    inventoryInfo?: {
        inventoryLevel?: number;
        reorderPoint?: number;
        managementMethod?: string | undefined;
        warehouse?: string | undefined;
        location?: string | undefined;
    }
}

export type CreateItemInput = Omit<Item, 'id'>;
export type UpdateItemInput = Partial<CreateItemInput>;
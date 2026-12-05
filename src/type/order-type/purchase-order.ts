import { Item } from "../item-types"

export interface purchaseOrder{
    id: string,
    vendorId: string,
    purchaseOrderItems: purchaseOrderItems[]
}

export interface purchaseOrderItems {
    item: Item
    order: number
}
import { Item } from "../item-types"

export interface inboundOrder {
    id: string,
    date: Date,
    purchaseOrderid: string
    createdAt: Date;
}


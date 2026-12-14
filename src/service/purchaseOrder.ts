import { db } from "@/config/firebase";
import { purchaseOrder, purchaseOrderItems } from "@/type/order-type/purchase-order";
import { collection, doc, getDoc, getDocs, limit, query, where } from "firebase/firestore";
import { itemService } from "./ItemService";


const COLLECTION = "purchaseOrder";

async function getItems(items: Record<string, {item_id: string, order: number}>) {
    
    if(!items) return null;
    // get the vale from item in firestore
    const entries = Object.values(items)

    try {
        const Items = await Promise.all(
            entries.map( 
                async({ item_id, order}) => {
                    const item = await itemService.getById(item_id)
                    // fetch and return item object
                    if(!item) {
                        throw new Error(`Item not found: id:${item_id}`)
                    }
                    
                    return { item, order }
                }
            )
        )
        return Items as purchaseOrderItems[];
    } catch (error) {
        throw error
    }
    
    
}

export const purchaseOrderService = {

    async getPurchaseOrderList(): Promise<purchaseOrder[]> {
        const docSnap = await getDocs(collection(db, COLLECTION));
        return docSnap.docs.map((doc) => ({
            ...doc.data(),
            id: doc.data().id,
        }) as purchaseOrder)
    },

    async searchPurchaseOrder(q: string | undefined): Promise<purchaseOrder[]> {
        if ( q === undefined) {
            q = ""
        }
        const dbRef = collection(db, COLLECTION)

        const Q = q 
            ? query(dbRef, where("id_vendor", "==", q))
            : query (dbRef)
        
        const docSnap = await getDocs(Q);
        return docSnap.docs.map((doc) => ({
            ...doc.data(),
            id: doc.data().id,
        }) as purchaseOrder)
        
    },

    async getPurchaseOrderById(id: string) : Promise<purchaseOrder | null> {
        const dbRef = collection(db, COLLECTION)
        const q = query(dbRef, where("id", "==", id), limit(1))
        
        const docSnap = await getDocs(q)

        if (docSnap.empty) return null
        
        const data = docSnap.docs[0].data()

        const items = await getItems(data.item);

        return {
            id: data.id,
            vendorId: data.id_vendor,
            purchaseOrderItems: items,
        } as purchaseOrder
    }
}
import { db } from "@/config/firebase";
import TypesenseClient from "@/config/typeSense";
import { purchaseOrder } from "@/type/order-type/purchase-order";
import { collection, getDocs, query, where } from "firebase/firestore";


const COLLECTION = "purchaseOrder";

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
}
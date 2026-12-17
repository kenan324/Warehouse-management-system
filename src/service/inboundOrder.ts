import { db } from "@/config/firebase";
import { purchaseOrder, purchaseOrderItems } from "@/type/order-type/purchase-order";
import { addDoc, collection, doc, getDoc, getDocs, limit, query, runTransaction, Timestamp, where } from "firebase/firestore";
import { itemService } from "./ItemService";
import { CreateInboundOrderSchemaType, InboundOrderSchemaType } from "@/schemas/inboundOrder-schema";


const COLLECTION = "inboundOrder";
const key = `draftInboundOrder`;

let idPromise: Promise<string> | null = null // cache in flight promise

export const inboundOrderService = {

    async generateInboundOrderId(): Promise<string> {
        const counterRef = doc(db, "counters",COLLECTION)
        // creating a collection for counter id 
        // the counter itself will have gap if the order is deleted or abandoned
        return await runTransaction(db, async (transaction) => {

        const counter = await transaction.get(counterRef)
        const last = counter.exists() ? counter.data().last : 0;
        const next = last + 1;
        
        const ioID = `PO-${next}`;

        transaction.set(counterRef, { last: next });
        return ioID;
        });
    },

    async doesIdExist(id: string): Promise<boolean> {
        const dbRef = collection(db, COLLECTION)
        const q = query(dbRef, where("id", "==", id), limit(1))
                
        const docSnap = await getDocs(q)
        
        return !docSnap.empty
    },

    // get inbound order id is a function for loading or generating id from db

    // the local storage is a temporary solution for storing 
    //  id data , if multiple users or devices are working on storing data
    // the backend should be used (example uid collection with reserved ids for draft data) 

    async getInboundOrderId(): Promise<string> {

        const draft = localStorage.getItem(key); // TODO implement user collection
        if (draft) return draft;

        return idPromise ??= this.generateInboundOrderId()
            .then((id) => {
                localStorage.setItem(key, id)
                return id
            })
            .finally(() => {idPromise = null});
    },

    async create(data: CreateInboundOrderSchemaType): Promise<void>{
        data.createdAt = Timestamp.now().toDate()
        try {
            await addDoc(collection(db, COLLECTION), data);
        } catch (error) {
            throw error;
        }
    }
}
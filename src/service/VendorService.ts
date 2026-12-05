import { db } from "@/config/firebase";
import { Vendor } from "@/type/vendor-types";
import { collection, getDocs } from "firebase/firestore";


const COLLECTION = "vendor";

export const vendorService = {

    async getVendorList(): Promise<Vendor[]>{
        const docSnap = await getDocs(collection(db, COLLECTION));
        return docSnap.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id,
        }) as Vendor)
    },
}
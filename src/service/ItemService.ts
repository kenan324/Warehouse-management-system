import { Item } from "@/type/item-types";
import { db } from "@/config/firebase"
import { addDoc, count, collection, deleteDoc, doc, getDoc, getDocs, limit, query, updateDoc, getCountFromServer, orderBy, startAfter, QueryDocumentSnapshot, serverTimestamp, Timestamp } from "firebase/firestore";
import { CreateItemSchemaType, UpdateItemSchemaType } from "@/schemas/item-schema";
import { dummiesitems } from "@/type/dummy-items";
import { SearchQuery } from "@/type/searchParams";


const COLLECTION = "items";

type ItemsPage = {
    items: Item[],
    totalItems: number,
    totalPages: number,
}

export const itemService = {
    
    async itemExist(id: string): Promise<boolean> {
        const docSnap = await getDoc(doc(db, COLLECTION, id));
        return docSnap.exists();
    },

    async list(): Promise<Item[]> {
        const docSnap = await getDocs(collection(db,COLLECTION));
        return docSnap.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id,
        }) as Item)
    },

    async getById(id: string): Promise<Item | null> {
        const docSnap = await getDoc(doc(db,COLLECTION,id));
        
        if(!docSnap.exists()) return null;

        const data = docSnap.data()
        return {
            ...data,
            id: docSnap.id,
            createdAt: data.createdAt?.toDate()
        } as Item
    },

    async create(data: CreateItemSchemaType): Promise<void> {
        data.createdAt = Timestamp.now().toDate()
        try {
            await addDoc(collection(db, COLLECTION), data);
        } catch (error) {
            throw error;
        }
    },

    async update(data: UpdateItemSchemaType, id: string): Promise<void> {
        data.createdAt = Timestamp.now().toDate()
        try {
            await updateDoc(doc(db,COLLECTION, id), data);
        } catch (error) {
            throw error;
        }
    },
    
    async delete(id: string): Promise<void> {
        try {
            await deleteDoc(doc(db, COLLECTION, id));
        } catch (error) {
            throw error;
        }
    },

    async getItemsPage(limitCount: number, searchQuery: SearchQuery): Promise<ItemsPage>{

        const totalSnap = await getCountFromServer(collection(db,COLLECTION));
        const totalItems = totalSnap.data().count;
        const totalPages = Math.ceil(totalItems / limitCount);
        const page = searchQuery.page;

        const currentPage = Math.min(Math.max(1, page), totalPages)

        console.log(searchQuery)
        const q = query(collection(db,COLLECTION),
            limit(currentPage * limitCount),
            orderBy(searchQuery.sort, searchQuery.order),
        )
        
        const docSnap = await getDocs(q);
        
        const items : Item[] = docSnap.docs
        .slice((currentPage - 1) * limitCount)
        .map((doc) => ({
            ...doc.data(),
            id: doc.id,
            createdAt: doc.data().createdAt?.toDate(),
        })) as Item[];
        return { items, totalItems, totalPages }
    },

    async createDummyData(): Promise<void> {
        const dummy =  dummiesitems;
        try {
            for (const item of dummy) {
                item.createdAt = Timestamp.now().toDate()
                await addDoc(collection(db, COLLECTION,),item);
            };
        } catch (error) {
            throw error;            
        }
    }
}
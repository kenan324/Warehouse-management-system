"use client"
import Button from "@/components/ui/Button/Button";
import Searchbar from "@/components/ui/Searchbar/Searchbar";
import { PlusIcon } from "@/icons";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ItemControlProp {
    onChangeItemControl: (query: string) => void;
}


export default function ItemControl({
onChangeItemControl
}: ItemControlProp) {
    const router  = useRouter();

    return (
        <div className="flex items-center justify-between mt-4 p-6 bg-white rounded-lg shadow-md">
            <div className="w-65">
                <Searchbar onSearchChange={(v) => (onChangeItemControl(v))}/>
            </div>
            
            <Button size="sm" variant="primary" 
            className={`flex items-center
            bg-[#0A66C2]  text-white hover:bg-[#16437E] focus:bg-[#16437E] active:bg-[#09223b] active:text-white/70 
            `}
            startIcon={ <PlusIcon className="w-3 h-3"/> }
            onClick={() => router.push("/add-item")}
            >
                Add Item
            </Button>
        </div> 
    );
}
"use client"

import { useState } from "react";
import Button from "../Button/Button";
import { useRouter } from "next/navigation";
import { buildSearchString, getSearchRef } from "@/utils/buildSearchRef/buildSearchRef";


interface PaginationProp {
    totalPages: number,
    totalItems: number,
    size: number
}

const Pagination: React.FC<PaginationProp> = (
    {
        totalPages,
        totalItems,
        size,
    }
) => {
    const [page, setPage] = useState(1);

    // calculate item rage
    
    const startItem = totalItems === 0 
        ? 0
        : (page - 1) * size + 1;

    const endItem = Math.min( page * size, totalItems)

    const itemCenter = Math.floor(size / 2);
    // calculate dynamic range

    const dynamicStart = Math.max(
        0,
        Math.min(page - itemCenter, totalPages - size)
    )

    const dynamicEnd = Math.min(dynamicStart + size, totalItems)

    const pageArray = Array.from(
        {length : dynamicEnd - dynamicStart},
        (_, i) => dynamicStart + i + 1
    )

    const router = useRouter();
    const handleChange = (i: number) => {
        
        const { sort , order } = getSearchRef();

        const page = String(i);

        const stringRef = buildSearchString("/stock", { page: page, sort: sort, order: order})
        router.push(stringRef)
    } 

    return (
        <div className="flex items-center justify-between p-6 border border-gray-200 rounded-b-lg shadow-md">
            <div className="flex gap-1">

                {pageArray.map((i) => (
                    <Button 
                    key={i}
                    type="button" 
                    size="sm"
                    className={` shadow-none transition-none
                        ${
                            page === i
                                ? "bg-[#0A66C2]  text-white"
                                : ""
                        }`}
                    onClick={() => handleChange(i)}
                    >
                        {i}
                    </Button>
                    ) )
                }
            </div>
            <div>
                <span> {startItem}-{endItem} of {totalItems} </span>
            </div>
        </div>
      );
};

export default Pagination;

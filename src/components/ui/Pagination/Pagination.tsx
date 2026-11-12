"use client"

import { useEffect, useState } from "react";
import Button from "../Button/Button";
import { useRouter } from "next/navigation";
import { buildSearchString, getSearchRef } from "@/utils/buildSearchRef/buildSearchRef";



interface PaginationProp {
    page: number,
    visiblePage: number,
    totalItems: number,
    size: number,
    q: string
}

const Pagination: React.FC<PaginationProp> = (
    {
        visiblePage,
        totalItems,
        size,
        page,
        q
    }
) => {
    const [Page, setPage] = useState(page);

    useEffect( () => {
        // set the page to 1 when the user types 
        if(q) {
            setPage(1)
            return
        }
        setPage(page)
    }, [page, q])

    // calculate item rage

    const totalPages = Math.ceil(totalItems / size)
    
    const startItem = totalItems === 0 
        ? 0
        : (Page - 1) * size + 1;

    const endItem = Math.min( Page * size, totalItems)

    const itemCenter = Math.floor(visiblePage / 2);
    // calculate dynamic range

    const dynamicStart = Math.max(
        0,
        Math.min(Page - 1 - itemCenter, totalPages - visiblePage)
    )

    const dynamicEnd = Math.min(dynamicStart + visiblePage, totalPages)

    const pageArray = Array.from(
        {length : dynamicEnd - dynamicStart},
        (_, i) => dynamicStart + i + 1
    )

    const router = useRouter();
    const handleChange = (i: number) => {
        
        const { sort , order } = getSearchRef();

        setPage(i);

        const stringRef = buildSearchString("/stock", { page: String(i), sort: sort, order: order, q:q })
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
                            Page === i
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

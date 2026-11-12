"use client"
import Image from "next/image";
import {Table, TableBody, TableCell, TableHeader, TableRow } from "../../ui/Table/Table";
import { Item } from "@/type/item-types";
import Button from "../../ui/Button/Button";
import { BinIcon, PlusIcon } from "@/icons";
import { useEffect, useState } from "react";
import { deleteItem } from "@/action/item-action";
import { useRouter } from "next/navigation";
import ItemControl from "../ItemControl/ItemControl";
import { buildSearchString, getSearchRef } from "@/utils/buildSearchRef/buildSearchRef";
import { Order } from "@/type/searchParams";
import Pagination from "@/components/ui/Pagination/Pagination";
import { PAGE_SIZE } from "@/constants/global";
import { trim } from "firebase/firestore/pipelines";
import { set } from "zod";

const columns = [
    {
        key: "name",
        label: "Name"
    },
    {
        key: "sku",
        label: "SKU"
    },
    {
        key: "inventoryInfo.inventoryLevel",
        label: "Inventory Level"
    },
    {
        key: "unit",
        label: "Unit"
    },
    {
        key: "itemMasterStatus",
        label: "Item Master Status"
    },
        
    {
        key: "code.upc",
        label: "UPC"
    },
    {
        key: "code.ean",
        label: "EAN"
    },
    {
        key: "pricingInfo.sellingPrice",
        label: "Selling Price"
    }
]

type Pagination = {
    page: number,
    totalItems: number,
}

interface ItemTableProp {
    tableItem : Item[],
    pagination: Pagination,
}

export default function ItemTable({tableItem, pagination}: ItemTableProp) {

    const [items, setItems] = useState<Item[]>(tableItem);
    const [page, setPage] = useState(pagination.page);
    const [totalItems, setTotalItems] = useState(pagination.totalItems);
    const [ query, setQuery ] = useState("");
    const router = useRouter();

    const handleDelete = async (item: Item) => {
        const prevItems = items;

        setItems(prev => prev.filter(item => item.id !== item.id));
        const result = await deleteItem( item.id, item.productInfo?.imagesID! );
        if(!result.success){
           setItems(prevItems)
        }
    };

    const handleEdit= (id: string) => {
        router.push(`/edit/${id}`)
    };

    const handleChange = (e: React.MouseEvent<HTMLTableCellElement>, order?: Order) => {
        if (!order) return;

        const sort = e.currentTarget.id;

        const { page } = getSearchRef();

        const stringRef = buildSearchString("/stock", { page: page, sort: sort, order: order, q:query})
        router.push(stringRef)
    }
    // add local query const because of a forever loop setQuery("*") default
    const localQuery = query || "*"

    useEffect(() => {

        const { q } = getSearchRef();

        // to do change search conflict if statement 

        // make sure that the search query does not conflict with the current getItemsPage() q
        if (localQuery === q) {
            return
        }
        const searchItems = async () => {

            const response = await fetch("api/products/search/" ,{
                method: 'PUT',
                body: JSON.stringify(localQuery),
            });
            if(!response.ok) {
                throw new Error ("failed to search products")
            }
            //update the items and total number of items
            const {items, totalItems}= await response.json();
            setItems(items)
            setTotalItems(totalItems)
            setPage(pagination.page) // update page state 
        }

        searchItems();
    }, [localQuery])

    // set items from the page query 
    useEffect(()=> {
       setItems(tableItem)
    }, [tableItem])
    return(
        <div className="flex flex-col gap-y-3 mb-0">
            <ItemControl onChangeItemControl={setQuery}/>
            <div className="overflow-hidden rounded-x1 border border-gray-200">
                <Table className="max-w-full overflow-x-auto">
                    <TableHeader className="border-b border-gray-10">
                        <TableRow>
                            {columns.map((columns) => (
                                <TableCell isHeader key={columns.key} onClick={handleChange} id={columns.key}
                                className="first:text-left border-b-2 border-gray-200 bg-gray-50 px-3 py-2.5 font-semibold text-gray"
                                >
                                    {columns.label}
                                </TableCell>
                            ))}
                            <TableCell isHeader className="first:text-left border-b-2 border-gray-200 bg-gray-50 px-3 py-2.5 font-semibold text-gray">
                                Option
                            </TableCell>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.map((item) => (
                            <TableRow key={item.id} className="group hover:bg-gray-100">
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <div className="flex items-center">
                                        <Image
                                        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                                        alt= "test Image"
                                        width={50}
                                        height={50}
                                        className="mr-4 rounded-1 border border-gray-200 bg-white object-contain"
                                        ></Image>
                                        <span>{item.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.sku}
                                </TableCell>
                                 <TableCell className="h-10 border-b border-gray-100 px-3 py-2.5">
                                    {item.inventoryInfo?.inventoryLevel}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.unit}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.itemMasterStatus}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.code?.upc}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.code?.ean}
                                </TableCell>
                                <TableCell className="h-10 border-b border-gray-100 px-3 py-2.5">
                                    {item.pricingInfo?.sellingPrice}
                                </TableCell>

                                <TableCell className="h-10 w-30 items-center border-b border-gray-100 px-3 py-2.5">
                                    <div className=" hidden items-center justify-center gap-2 group-hover:flex">
                                    <Button 
                                        className="flex h-10 w-10 items-center justify-center rounded-full! p-0"
                                        size="sm"
                                        variant="outline"
                                        onClick={()=> handleDelete(item)}
                                        >
                                            <BinIcon className="w-full h-full object-contain"/>
                                        </Button>
                                        <Button 
                                        className="flex  h-10 w-10 items-center justify-center rounded-full! p-0"
                                        variant="outline"
                                        onClick={()=> handleEdit(item.id!)}
                                        >
                                            <PlusIcon  className="w-full h-full object-contain"/>
                                        </Button> 
                                    </div>
                                    
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Pagination page={page} totalItems={totalItems} size={PAGE_SIZE} visiblePage={5} q={query}/> 
            </div>
        </div>

    );
}
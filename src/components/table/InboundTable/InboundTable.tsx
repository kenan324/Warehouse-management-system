"use client"
import Image from "next/image";
import {Table, TableBody, TableCell, TableHeader, TableRow } from "../../ui/Table/Table";
import { Item } from "@/type/item-types";
import { useEffect, useState } from "react";
import Input from "@/components/form/input/InputField";
import { purchaseOrder, purchaseOrderItems } from "@/type/order-type/purchase-order";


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
        key: "ordered",
        label: "Ordered"
    },
    {
        key: "received",
        label: "Received"
    },
    {
        key: "damaged",
        label: "Damaged"
    },
]

export interface inboundItem {
    item: Item,
    numberOrdered: number,
    numberReceived?: number,
    numberDamaged?: number
}

interface InboundTableProp {
    items : purchaseOrderItems[],
}

export default function InboundTable({items: tableItems}: InboundTableProp) {

    const inboundItem: inboundItem[] = tableItems.map(({item, order}) => ({
            item: item,
            numberOrdered: order,
            numberReceived: order,
            numberDamaged: 0,
    }))

    const [inboundItems, setInboundItems] = useState<inboundItem[]>(inboundItem);

    const handleChange = (id: string, value: number) => {
        setInboundItems((prev) => 
            prev.map((inboundItem) => inboundItem.item.id === id 
                ? { ...inboundItem, numberReceived: value}
                : inboundItem
            )
        );
    }

    return(
        <div className="flex flex-col gap-y-3 mb-0 w-3/4 ">
            <div className="overflow-hidden rounded-x1 border border-gray-200">
                <Table className="w-full table-fixed max-w-full overflow-x-auto">
                    <TableHeader className="border-b border-gray-10">
                        <TableRow>
                            {columns.map((columns) => (
                                <TableCell key={columns.key} id={columns.key}
                                className="first:text-left last:pr-6 border-b-2 border-gray-200 bg-gray-50 px-3 py-2.5 font-semibold text-gray"
                                >
                                    {columns.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inboundItems.map((inboundItem) => (
                            <TableRow key={inboundItem.item.id} className="group hover:bg-gray-100">
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {inboundItem.item.name}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {inboundItem.item.sku}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {inboundItem.numberOrdered}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 pr-3 py-2.5">
                                    <Input 
                                        
                                        name="numberReceived"
                                        type="number"
                                        value={inboundItem.numberReceived === 0 ? "" : inboundItem.numberReceived} 
                                        onChange={(e) => handleChange(inboundItem.item.id, Number(e.target.value))} 
                                        min={0}>
                                    </Input>
                                </TableCell>
                                <TableCell className="h-10 border-b border-gray-100 pr-3 py-2.5 ">
                                    <Input 
                        
                                        name="numberDamaged"
                                        type="number" 
                                        placeholder="0" 
                                        min={0}>
                                    </Input>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>

    );
}
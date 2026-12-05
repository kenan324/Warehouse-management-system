"use client"
import Image from "next/image";
import {Table, TableBody, TableCell, TableHeader, TableRow } from "../../ui/Table/Table";
import { Item } from "@/type/item-types";
import { useState } from "react";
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
    id: string;
    name: string;
    sku: string;
    numberOrdered: number,
    numberReceived?: number,
    numberDamaged?: number
}

interface InboundTableProp {
    tableItem : purchaseOrderItems[],
}

export default function InboundTable({tableItem}: InboundTableProp) {

    const inboundItem: inboundItem[] = tableItem.map(({item, order}) => ({
            id: item.id,
            name: item.name,
            sku: item.sku,
            numberOrdered: order,
            numberReceived: order,
            numberDamaged: 0,
    }))

    const [items, setItems] = useState<inboundItem[]>(inboundItem);

    const handleChange = (id: string, value: number) => {
        setItems((prev) => 
            prev.map((item) => item.id === id 
                ? { ...item, numberReceived: value}
                : item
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
                        {items.map((item) => (
                            <TableRow key={item.id} className="group hover:bg-gray-100">
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.name}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.sku}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 px-3 py-2.5">
                                    {item.numberOrdered}
                                </TableCell>
                                <TableCell className="h-10  border-b border-gray-100 pr-3 py-2.5">
                                    <Input 
                                        
                                        name="numberReceived"
                                        type="number"
                                        value={item.numberReceived === 0 ? "" : item.numberReceived} 
                                        onChange={(e) => handleChange(item.id, Number(e.target.value))} 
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
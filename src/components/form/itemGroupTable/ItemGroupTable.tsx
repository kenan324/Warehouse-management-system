"use client"
import {Table, TableBody, TableCell, TableHeader, TableRow } from "../../ui/Table/Table";
import Button from "../../ui/Button/Button";
import { BinIcon, PlusIcon } from "@/icons";
import React, { ChangeEvent, useEffect, useState } from "react";
import NumberField from "../numberfield/NumberField";
import Select from "../select/Select";
import { getSelectedOption } from "@/utils/options/options";
import { Option } from "@/type/option-type";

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
        key: "inventoryInfo.reorderPoint",
        label: "Reorder Level"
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
    },
    {
        key: "pricingInfo.costPrice",
        label: "Cost Price"
    },
]

const select: Option[]= [
    {
        name: "Unit",
        subOptions: [
            { value: "box", label: "Box" },
            { value: "bag", label: "Bag" },
            { value: "bundle", label: "Bundle" },
        ]
    },
    {
        name: "ItemMasterStatus",
        subOptions: [
            { value: "marketing", label: "Marketing" },
            { value: "template", label: "Template" },
            { value: "development", label: "Development" },
        ]
    },
    {
        name: "Vendor",
        subOptions: [
            { value: "Bingo", label: "bingo" },
        ]
    },
    {
        name: "Brand",
        subOptions: [
            { value: "bingo", label: "Bingo" },
            { value: "adidas", label: "Adidas" },

        ]
    },
    {
        name: "InventoryManagementMethod",
        subOptions: [
            { value: "FIFO", label: "FIFO (First In, First Out)" },
            { value: "LIFO", label: "LIFO (Last In, First Out)" },
            { value: "FEFO", label: "FEFO (First Expired, First Out)" },
            { value: "LEFO", label: "LEFO (Last Expired, First Out)" },
        ]
    },
        {
        name: "Warehouse",
        subOptions: [
            { value: "WH0", label: "Warehouse 1" },
            { value: "WH1", label: "Warehouse 2" },
        ]
    },
];

interface ItemGroupTableProp {
    name: string;
    options: string[];
    onChange: <T extends {
        name: string;
        value: string;
    }>
    (e: React.ChangeEvent<T>) => void; 
    onChangeOptions?: (options: string[]) => void;
}    
interface Item {
    id: string,
    option: string
}

export default function ItemGroupTable(
    {name, options, onChange, onChangeOptions} : ItemGroupTableProp
) {
    const generateName = (option: string) => {
        return `${name}/${option}`
    }

    const [items, setItems] = useState<Item[]>([]);

    const handleDelete = (id: string) => {
        const updatedItem = items.filter((item) => item.id !== id)
        setItems(updatedItem);
        onChangeOptions?.(updatedItem.map((item) => item.option));
    };

    const handleChange = (id: string, value: string) => {

    };

    useEffect(() => {
        setItems(options.map((option) => ({
            id: crypto.randomUUID(),
            option,
        })))
    }, [options])
    return(
        <div className="flex flex-col gap-y-3 mb-0">
            <div className="overflow-hidden rounded-x1 border border-gray-200 overflow-x-auto overflow-y-auto max-h-157.5">
                <Table>
                    <TableHeader className="border-b border-gray-10">
                        <TableRow>
                            {columns.map((columns) => (
                                <TableCell key={columns.key} id={columns.key} 
                                className="first:text-left border-b-2 border-gray-200 bg-gray-50 px-3 py-2.5 font-semibold text-gray"
                                >
                                    {columns.label}
                                </TableCell>
                            ))}
                            <TableCell className="first:text-left border-b-2 border-gray-200 bg-gray-50 px-3 py-2.5 font-semibold text-gray">
                                Option
                            </TableCell>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        { items.map((item, i) => ( 
                            <TableRow key={item.id} className="group hover:bg-gray-100">
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <input type="text" name="text" value={generateName(item.option)} onChange={(e) => handleChange(item.id, e.target.value)}/>
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <input className="w-32" name="sku" placeholder="Enter here" min="1" max="20"
                                        onChange={onChange}
                                    />
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <NumberField className="w-32" name="inventoryLevel" placeholder="0"
                                        onChange={onChange}
                                    />
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <NumberField className="w-32" name="reorderPoint" placeholder="0"
                                    onChange={onChange}/>
                                </TableCell>                
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <Select    
                                        className="w-32"
                                        name="itemMasterStatus"                              
                                        options={getSelectedOption(select, "ItemMasterStatus")}
                                        placeholder="Select an option"
                                        onChange={onChange}
                                    >
                                    </Select>
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <input className="w-27" name="upc" placeholder="Enter here" max="12"
                                        onChange={onChange}
                                    />
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <input className="w-28" name="ean" placeholder="Enter here" min="8" max="13"
                                        onChange={onChange}
                                    />
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <NumberField className="w-32" name="sellingPrice" placeholder="0.00" step="0.01"
                                        onChange={onChange}
                                    />
                                </TableCell>
                                <TableCell className="border-b border-gray-100 px-3 py-2.5">
                                    <NumberField className="w-32" name="costPrice" placeholder="0.00" step="0.01"
                                        onChange={onChange}
                                    />
                                </TableCell>
                                <TableCell className="h-10 w-30 items-center border-b border-gray-100 px-3 py-2.5">
                                    <div className=" hidden items-center justify-center gap-2 group-hover:flex">
                                    <Button 
                                        className="flex h-10 w-10 items-center justify-center rounded-full! p-0"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleDelete(item.id)}
                                        >
                                            <BinIcon className="w-full h-full object-contain"/>
                                        </Button>
                                    </div>
                                    
                                </TableCell>
                            </TableRow>
                        ))}  
                    </TableBody>
                </Table>
            </div>
        </div>

    );
}
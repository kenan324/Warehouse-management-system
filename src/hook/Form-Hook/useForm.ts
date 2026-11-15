"use client"


import { Item } from "@/type/item-types";
import { useState } from "react";

export function useItem() {

    const [ attributeOptions, setAttributeOptions ] = useState<string[]>([])
    
    // the user has to fill mandatory values before the form is valid
    type ItemFrom = Omit<Item, 'id'|'createdAt'>;

    const [form, setForm] = useState<ItemFrom>({
        name: "",
        sku: "",
        unit: "",
        itemMasterStatus: "",
    });

    const [editTextarea, setEditTextarea] = useState(true)

    const formValid = Object.values(form)
    .filter(value => typeof value === "string")
    // string for now 
    .every(value => value.trim().length > 0);

    // handle Change to HtmlInputElements or HtmlSelectElements ets...
    function handleChange 
    <T extends { name: string; value:string } >
        (e: React.ChangeEvent<T>) {
            setForm(prev => ({...prev, [e.target.name]: e.target.value}))
        }


    const handleEditTextarea = () => {
        setEditTextarea((prev) => !prev);
        
    }

    const handleChangeOptions = (options: string[]) => {
        setAttributeOptions(options)
    }
    return {
        form,
        setForm,
        handleChange,
        formValid,
        handleEditTextarea,
        editTextarea,
        handleChangeOptions,
        attributeOptions,
        setAttributeOptions,
    }
}
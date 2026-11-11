"use client"

import { useDebounceHook } from "@/hook/Debounce-hook/useDebounce";
import { Search, X } from "@/icons"
import { useEffect, useState } from "react"


interface SearchbarProp {
    onSearchChange: (query: string) => void;
}

export default function Searchbar({
    onSearchChange
}:SearchbarProp) {
    const [ text, setText ] = useState("");
    const [ focus, setFocus ] = useState(false);

    const debouncedText = useDebounceHook(text, 400);

    const ClearText = () => {
        setText("");
        setFocus(false)
    }

    const handleText = (v: string) => {
        return v
        .toLocaleLowerCase()
        .normalize("NFD")
        .trim()
    }

    useEffect(() => {
        onSearchChange(handleText(debouncedText))
    }, [debouncedText, onSearchChange])
    
    return(
        <div className="flex items-center gap-2">
            <div className=" relative flex-1 min-w-0">
                <input 
                className={`
                appearance-none flex-1 rounded-md  pr-10 tracking-wide box-border w-full border-2  py-2 border-gray-300 hover:border-gray-400 text-gray-800 focus:border-gray-900 focus:outline-none focus:shadow-outline
                ${
                    text.length !==0 ? " pl-3" :"pl-10"
                }`}
                
                id="search"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onBlur={() => setFocus(false)}
                type="text" 
                placeholder="Search..."
                />
                <div id="delete" onClick={ClearText} className="absolute right-0 inset-y-0 flex items-center">
                    <X className={"-ml-1 mr-3 h-5 w-5 cursor-pointer text-gray-300 hover:text-gray-400"}/>
                </div>
                { text.length ===0 || focus ? (
                    <div className="absolute left-0 inset-y-0 flex items-center">
                        <Search className={"h-5 w-6 ml-3 text-gray-400 "}/>
                    </div>
                ): (
                    <></>
                )}
            </div>
        </div>
    )
}
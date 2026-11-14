import InputLabel from "@/components/components-cards/InputLabel";
import React, { ChangeEvent, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface InputProps {
    id?: string;
    name?: string;
    placeholder?: string;
    attribute?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; // it can use the React change event because i want use server action for the value instead of onChangeOptions
    options?: string[];
    onChangeOptions?: (options: string[]) => void;
    disabled?: boolean;
}

const AttributesInput: React.FC<InputProps> = ({
    id,
    name,
    placeholder,
    attribute,
    onChange,
    options: opt = [],
    onChangeOptions,
    disabled,
}) => {

    const [ text, setText ] = useState("")
    const [ options, setOptions ] = useState<string[]>(opt)

    useEffect(() => {
        onChangeOptions?.(options)
    }, [options, onChangeOptions]);

    const updateOptions = (option: string) => {
        // to check if the word is upper or love case sensitive 
        setOptions((prev) => {
            if(prev.some((o) => o.toLowerCase() === option.toLowerCase())){
                return prev;
            }
            return [...prev, option];
        });
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;

        if (!/\s/.test(input)){
            setText(input)
            return
        }
        setText("");

        // check for empty string 
        const option = input.trim();
        if (!option) return

        updateOptions(option)
    }

    const handleDelete = (index: number) => {
        setOptions(prev => prev.filter((_,i) => i !== index))
    }

    return (
        <div className="flex flex-row gap-5">
            <div className="flex flex-col gap-2">
                <InputLabel>
                    Attribute
                </InputLabel>

                <input 
                    id={id}
                    name={name}
                    placeholder={placeholder}
                    value={attribute}
                    onChange={onChange}
                    disabled={disabled}
                    className={`border rounded-lg px-3 py-2 border-transparent outline-none bg-[#f3f3f3] transition-all duration-500 hover:border-[#4a9dec] focus:border-[#4a9dec] focus:shadow-[0_0_0_7px_rgb(74_157_236/20%)] focus:bg-white`}
                />
            </div>
            <div className="flex flex-col flex-1 gap-2">
                <InputLabel>
                    Possible Options
                </InputLabel>
                <div className="flex flex-wrap flex-1 min-w-30 text-left items-center border rounded-lg px-3 py-2 gap-2 border-transparent outline-none bg-[#f3f3f3] transition-all duration-500 focus-within:border-[#4a9dec] focus:border-[#4a9dec] focus-within:shadow-[0_0_0_7px_rgb(74_157_236/20%)] focus-within:bg-white
                ">
                        {options.map((option, index) => (
                            <span
                                key={index}
                                className="flex items-center gap-1 bg-white border rounded-md pl-3 pr-1 py-0.5 text-sm"
                            >
                                {option}
                                <button 
                                type="button"
                                className="flex h-5 w-5 items-center justify-center cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(index);
                                }}
                                >x</button>
                            </span>
                        ))}
                        <input 
                        type="text" 
                        id="attributes-options"
                        name="attributes-options"
                        value={text}
                        disabled={disabled}
                        onChange={handleChange}
                        className={`flex-1 w-full w-min-30 bg-transparent outline-none border-none`}
                        />
                </div>
            </div>
        </div>
    );
};

export default AttributesInput;
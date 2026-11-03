import React from "react";
import { twMerge } from "tailwind-merge";

interface numberFieldProps {
    id?: string;
    name?: string;
    step?: string;
    placeholder?: string;
    defaultValue?: number;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    disabled?: boolean;
    required?: boolean;
}

const NumberField: React.FC<numberFieldProps> = ({
    id,
    name,
    placeholder,
    defaultValue,
    step,
    onChange,
    className,
    disabled,
    required,
}) => {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target;
        const val = input.value;
        const decimalStep = step?.toString().split(".")[1].length ?? 0

        const index = val.indexOf(".");
        if ( index !== -1 && val.length - index -1 > decimalStep) {
            input.value = val.slice(0, index + decimalStep + 1);
        }

        onChange?.(e);
    }

    return (
            <input 
            type="number"
            step={step}
            id={id}
            name={name}
            placeholder={placeholder}
            defaultValue={defaultValue}
            onChange={handleChange}
            disabled={disabled}
            required={required}
            className={twMerge(`border rounded-lg px-3 py-2 border-transparent outline-none bg-[#f3f3f3] transition-all duration-500 hover:border-[#4a9dec] focus:border-[#4a9dec] focus:shadow-[0_0_0_7px_rgb(74_157_236/20%)] focus:bg-white
                [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
                `
                , className)}
            />
    );
};

export default NumberField;
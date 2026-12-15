import React from "react";
import { twMerge } from "tailwind-merge";

interface InputProps {
    type?: "text" | "number" | "email" | "password" | "date";
    id?: string;
    name?: string;
    placeholder?: string;
    defaultValue?: string | number;
    value?: string | number;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClick?: React.MouseEventHandler<HTMLInputElement>;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
    inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]
    className?: string;
    min?: string | number;
    max?: string | number;
    maxLength?: number;
    minLength?: number;
    disabled?: boolean;
    required?: boolean;
    readOnly?: boolean;
}

const Input: React.FC<InputProps> = ({
    type = "text",
    id,
    name,
    placeholder,
    defaultValue,
    value,
    onChange,
    onClick,
    onBlur,
    onKeyDown,
    inputMode,
    className,
    min,
    max,
    maxLength,
    minLength,
    disabled,
    required,
    readOnly,
}) => {

    return (
            <input 
            type={type}
            id={id}
            name={name}
            placeholder={placeholder}
            defaultValue={defaultValue}
            value={value}
            onChange={onChange}
            onClick={onClick}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
            inputMode={inputMode}
            readOnly={readOnly}
            min={min}
            max={max}
            maxLength={maxLength}
            minLength={minLength}
            disabled={disabled}
            required={required}
            className={twMerge(`border rounded-lg px-3 py-2 border-transparent outline-none bg-[#f3f3f3] transition-all duration-500 hover:border-[#4a9dec] focus:border-[#4a9dec] focus:shadow-[0_0_0_7px_rgb(74_157_236/20%)] focus:bg-white)`
                , className)}
            />
    );
};

export default Input;
"use Client"

import { useEffect, useState } from "react"

export function useDebounceHook (value: string, delay: number) {
    const [debounceVal, setDebounceVal] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceVal(value)
        }, delay);

        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounceVal
}

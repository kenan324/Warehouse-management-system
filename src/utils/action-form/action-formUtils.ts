export const trim = (val: FormDataEntryValue | null)
 :string | undefined => {
    if (typeof val !== "string")
        return undefined;

    return val.trim() === '' ? undefined : val; 
};

// this function is used for filtering undefined values that
// user enters
export const parse = <T>(val: FormDataEntryValue[]) => {
    return val
        .filter((val): val is string => typeof val === "string")
        .map((val) => JSON.parse(val) as T)
}
// filters away a string form formdata and parse remaining 
// JSON string
export function filterUndefinedValues<T extends Record<string, any>>(
    obj: T
): Record<string, any> { 
    return Object.fromEntries(
        Object.entries(obj)
        .map(
            ([key, value]) => 
            {
                // will keep null in object 
                if (value !==null && typeof value === "object")
                    // returns value inside the object 
                    value = filterUndefinedValues(value);

                return [key, value];
            })
        .filter(
            ([,value]) => 
                value !== undefined && 
                // this filters inside the object
                // checks if the value is empty  
                !(
                    value !== null &&
                    typeof value === "object" && 
                    Object.keys(value).length === 0
                )
        )
    ) as Partial<T>
}
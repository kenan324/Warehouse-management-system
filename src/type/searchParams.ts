export type Order = "asc" | "desc";

export function isOrder(val: unknown): val is Order {
    return val === "asc" || val === "desc";
} 

export interface ParamsProp {
    page?: string,
    order?: Order,
    sort?: string,
    q?: string,
}

export interface SearchQuery {
    page: number,
    order: Order,
    sort: string,
    q?: string,
}

export type ParamType = Partial<ParamsProp>
export type SearchQueryType = Partial<SearchQuery>
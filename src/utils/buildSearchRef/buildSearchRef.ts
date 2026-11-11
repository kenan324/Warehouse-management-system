import { isOrder, Order, ParamType, SearchQuery, SearchQueryType } from "@/type/searchParams";

export const getSearchRef =() => {
    const param = new URLSearchParams(window.location.search);

    function parseOrder(v: string | null): Order | undefined {
        return isOrder(v) ? v : undefined;
    }
    return {
        page: param.get("page") || undefined,
        order: parseOrder(param.get("order")),
        sort: param.get("sort") || undefined,
        q: param.get("q") || undefined,
    }
}

export const buildSearchString = (path: string, query: ParamType) => {
    const param = new URLSearchParams();

    Object.entries(query).forEach(([key, v]) => {
        if(v !== undefined && v !== null && v !== "") {
            param.set(key, v)
        }
    })
    const queryString = param.toString()

    return queryString ? `${path}?${queryString}` : path
}
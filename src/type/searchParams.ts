type Order = "asc" | "desc";

export interface ParamsProp {
    page?: string,
    order?: Order,
    sort?: string,
}

export interface SearchQuery {
    page: number,
    order: Order,
    sort: string,
}

export type SearchQueryType = Partial<SearchQuery>
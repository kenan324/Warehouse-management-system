
import { Item } from "@/type/item-types";
import TypesenseClient from "@/config/typeSense"
import { SearchQuery } from "@/type/searchParams";

const COLLECTION = "items"

type ItemsPage = {
    items: Item[],
    totalItems: number,
    totalPages: number,
}

export const searchService = {

  async searchItem(q: string): Promise<Item[]> {
    const result = await TypesenseClient
    .collections<Item>(COLLECTION)
    .documents()
    .search({
      q,
      query_by: "name, sku, productInfo.brand, productInfo.vendor",
      prefix: true,
      num_typos: 1,
      per_page: 10,
    });
    return ( result.hits ?? []).map((h) => h.document as Item)
  },

  async getItemsPage(limitCount: number, searchQuery: SearchQuery): Promise<ItemsPage>{
    const params : Record<string, any> = {
      q: "*",
      query_by: "name, sku, productInfo.brand, productInfo.vendor",
      sort_by: `${searchQuery.sort}:${searchQuery.order}`,
      page: searchQuery.page,
      per_page: limitCount
    }

    const result = await TypesenseClient.collections(COLLECTION).documents().search(params);

    const totalPages = Math.ceil(result.found / limitCount)

    return {
      items: (result.hits?.map((h) => h.document as Item) ?? []),
      totalItems: result.found,
      totalPages: totalPages
    }
  },
      
}



import { Item } from "@/type/item-types";
import TypesenseClient from "@/config/typeSense"
import { SearchQuery } from "@/type/searchParams";
import { PAGE_SIZE } from "@/constants/global";

const COLLECTION = "items"

type ItemsPage = {
    items: Item[],
    totalItems: number,
}

export const searchService = {

  async searchItem(q: string): Promise<ItemsPage> {
    const result = await TypesenseClient
    .collections<Item>(COLLECTION)
    .documents()
    .search({
      q,
      query_by: "name, sku, productInfo.brand, productInfo.vendor",
      prefix: true,
      num_typos: 1,
      per_page: PAGE_SIZE,
    });
    return {
      items: ( result.hits ?? []).map((h) => h.document as Item),
      totalItems: result.found,
    }
  },

  async getItemsPage(limitCount: number, searchQuery: SearchQuery): Promise<ItemsPage>{
    const params : Record<string, any> = {
      q: searchQuery.q,
      query_by: "name, sku, productInfo.brand, productInfo.vendor",
      sort_by: `${searchQuery.sort}:${searchQuery.order}`,
      page: searchQuery.page,
      per_page: limitCount
    }

    const result = await TypesenseClient.collections(COLLECTION).documents().search(params);

    return {
      items: (result.hits?.map((h) => h.document as Item) ?? []),
      totalItems: result.found,
    }
  },
      
}


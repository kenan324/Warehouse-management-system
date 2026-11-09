
import { Item } from "@/type/item-types";
import TypesenseClient from "@/config/typeSense"

export async function searchItem(q: string): Promise<Item[]> {
  const result = await TypesenseClient
  .collections<Item>("items")
  .documents()
  .search({
    q,
    query_by: "name, sku, productInfo.brand, productInfo.vendor",
    prefix: true,
    num_typos: 1,
    per_page: 10,
  });
  return ( result.hits ?? []).map((h) => h.document as Item)
}
"use server"

import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import { itemService } from "@/service/ItemService";
import CreateItems from "@/components/other/create-Items/CreateItems";
import ItemTable from "@/components/table/ItemTable/ItemTable";
import Pagination from "@/components/ui/Pagination/Pagination";
import { ParamsProp, SearchQuery, SearchQueryType } from "@/type/searchParams";
import { searchQuerySchema } from "@/schemas/searchParams-schema";

export default async function Stock({
    searchParams
}: {
    searchParams: Promise<ParamsProp>
}) {
    const param = await searchParams;
    const PAGE_SIZE = 15;

    // to do add validation for query 

    // add default values for page query 
    const query: SearchQuery = {
        page: Number(param.page) || 1,
        order: param.order || "desc",
        sort: param.sort || "createdAt",
    }

    const{ items, totalItems, totalPages}= await itemService.getItemsPage(PAGE_SIZE, query);


    const itemsExist = () => {
        return items.length > 0 ;
    };

    return (
        <div className="flex-1 flex flex-col p-6 space-y-2 min-h-full">
            <PageBreadcrumbNav pageTitle="Inventory" path="inventory/stock-items" />
            {itemsExist() ? ( 
                <>
                <ItemTable tableItem={items}/>
                <Pagination totalItems={totalItems} totalPages={totalPages} size={PAGE_SIZE}/> 
                </>
            ): (
                <CreateItems/>
            )}
        </div>
    )
        
}
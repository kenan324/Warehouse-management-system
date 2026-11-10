"use server"

import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import CreateItems from "@/components/other/create-Items/CreateItems";
import ItemTable from "@/components/table/ItemTable/ItemTable";
import Pagination from "@/components/ui/Pagination/Pagination";
import { ParamsProp, SearchQuery, SearchQueryType } from "@/type/searchParams";
import { searchQuerySchema } from "@/schemas/searchParams-schema";
import { redirect } from "next/navigation";
import { searchService } from "@/service/SearchService";
import { PAGE_SIZE } from "@/constants/global";

export default async function Stock({
    searchParams
}: {
    searchParams: Promise<ParamsProp>
}) {
    const param = await searchParams;

    const result = searchQuerySchema.safeParse(param)

    if(!result.success) {
        redirect("/stock")
    }

    const query = result.data

    const{ items, totalItems, totalPages}= await searchService.getItemsPage(PAGE_SIZE, query)

    const page = Number(query.page);

    const itemsExist = () => {
        return items.length > 0 ;
    };

    return (
        <div className="flex-1 flex flex-col p-6 space-y-2 min-h-full">
            <PageBreadcrumbNav pageTitle="Inventory" path="inventory/stock-items" />
            {itemsExist() ? ( 
                <>
                <ItemTable tableItem={items}/>
                <Pagination page={page} totalItems={totalItems} totalPages={totalPages} size={PAGE_SIZE} visiblePage={5}/> 
                </>
            ): (
                <CreateItems/>
            )}
        </div>
    )
        
}
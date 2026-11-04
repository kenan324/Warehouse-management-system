"use server"

import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import { itemService } from "@/service/ItemService";
import CreateItems from "@/components/other/create-Items/CreateItems";
import ItemTable from "@/components/table/ItemTable/ItemTable";
import Pagination from "@/components/ui/Pagination/Pagination";

export default async function Stock({
    searchParams
}: {
    searchParams: Promise<{ page?: string}>
}) {
    const { page } = await searchParams;

    const currentPage = Number(page) || 1; 

    const PAGE_SIZE = 5;

    const{ items, totalItems, totalPages}= await itemService.getItemsPage(PAGE_SIZE, currentPage);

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
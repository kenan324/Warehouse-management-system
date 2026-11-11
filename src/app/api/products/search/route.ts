import { itemService } from "@/service/ItemService";
import { searchService } from "@/service/SearchService";
import { SearchQuery } from "@/type/searchParams";
import { NextRequest, NextResponse } from "next/server";


export async function PUT(request: NextRequest){
    try {
        const body = await request.json();

        const {items, totalItems} = await searchService.searchItem(body);

        return NextResponse.json(
            {items: items, totalItems: totalItems}, 
            {status: 200})

    } catch (error) {
        return NextResponse.json(
            { message: "Failed to search products"},
            { status: 500}
        )
    }
}
import { itemService } from "@/service/ItemService";
import { searchItem } from "@/service/SearchService";
import { SearchQuery } from "@/type/searchParams";
import { NextRequest, NextResponse } from "next/server";


export async function PUT(request: NextRequest){
    try {
        const body = await request.json();

        const result = await searchItem(body);

        return NextResponse.json(result, {status: 200})

    } catch (error) {
        return NextResponse.json(
            { message: "Failed to search products"},
            { status: 500}
        )
    }
}
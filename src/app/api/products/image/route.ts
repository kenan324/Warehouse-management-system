import { imageSchema } from "@/schemas/image-schema";
import { NextRequest, NextResponse } from "next/server";
import { imageService } from "@/service/ImageService";



export async function PUT(request: NextRequest) {
    try{
        const body = await request.json();
        const validation = imageSchema.safeParse({
            key: body.key,
            id: body.id,
            name: body.name,
            filetype: body.filetype,
            size: body.size,
        })

        if (!validation.success){
            return NextResponse.json(
            {error: "Validation failed"},
            { status: 501 });
        } 


        const presignedURL = await imageService.createSignedUrl(validation.data, validation.data.key);

        if(!presignedURL){
            return NextResponse.json(
               {error: "Generating presignedURL failed"},
               { status: 400 } 
            )
        }

        return NextResponse.json({presignedUrl: presignedURL}, { status: 200})

    } catch {
            return NextResponse.json(
            {error: "Server POST Error"},
            { status: 500 }
        );
    } 
} 


import { imageSchema } from "@/schemas/image-schema";
import { NextRequest, NextResponse } from "next/server";
import { imageService } from "@/service/ImageService";



export async function PUT(request: NextRequest) {
    try{
        const body = await request.json();
        const validation = imageSchema.safeParse({
            imagesID: body.imagesID,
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

        const data = validation.data;
        const fileExtension = data.filetype.split("/")[1];
        const key = `images/${data.imagesID}/${data.id}.${fileExtension}`;

        const presignedURL = await imageService.createSignedUrl(validation.data, key);

        if(!presignedURL){
            return NextResponse.json(
               {error: "Generating presignedURL failed"},
               { status: 400 } 
            )
        }

        return NextResponse.json({presignedUrl: presignedURL, key: key}, { status: 200})

    } catch {
            return NextResponse.json(
            {error: "Server POST Error"},
            { status: 500 }
        );
    } 
} 


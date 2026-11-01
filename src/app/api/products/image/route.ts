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

export async function DELETE(request: NextRequest) {
     try{
        const { images, imagesID } = await request.json()

        if (!Array.isArray(images)) {
            return NextResponse.json(
            {error: "images does not exist"},
            {status: 400}
            )
        }

        if (!imagesID){
            return NextResponse.json(
            {error: "imagesId does not exist"},
            {status: 400}
            )
        }

        const keys = images
            .map((image) => image.key )
            .filter(
                (key) => typeof key === "string" && key.trim() !== ""
            );


        if (keys.length === 0 ) {
            return NextResponse.json(
            {error: "keys does not exist"},
            {status: 400}
            )
        }

        await imageService.deleteKeys(keys);

        await imageService.delete(images, imagesID);

        return NextResponse.json({
            status: 200
        });

    } catch{
        return NextResponse.json(
            { error: "Failed to delete image" },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    const id = request.nextUrl.searchParams.get("id")


    if (!id) {
        return NextResponse.json(
        {error: "id does not exist"},
        {status: 400}
        );
    }

    try {
        const images = await imageService.getById(id);

        if(!images){
            return NextResponse.json(
            {error: "images does not exist"},
            {status: 400}
            )
        }

        return NextResponse.json({images: images}, { status: 200})

    } catch (error) {
        
    }

}
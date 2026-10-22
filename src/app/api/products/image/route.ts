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

        const presignedURL = await imageService.createSignedUrl(validation.data);

        if(!presignedURL){
            return NextResponse.json(
               {error: "Generating presignedURL failed"},
               { status: 400 } 
            )
        }

        return NextResponse.json({key: presignedURL}, { status: 200})

    } catch {
            return NextResponse.json(
            {error: "Server POST Error"},
            { status: 500 }
        );
    } 
} 


export async function POST(request: NextRequest){
    try{
        const formData = await request.formData();
        
        
        const file = formData.get("file") as File;

        const data = { 
            Buffer: Buffer.from(await file.arrayBuffer()),
            id: formData.get("id") as string,
            imageID: formData.get("imageID") as string,
            type: file.type,
        }

        //for uploading a s3 bucket you need to change the File object to binary;
        
        await imageService.uploadImageToCloud(data);
        return NextResponse.json({status: 200})
    }catch{
        return NextResponse.json(
            {error:"Server PUT Error"}, 
            {status: 500}
        );
    }
}

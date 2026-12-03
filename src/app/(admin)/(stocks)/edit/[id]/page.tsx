import EditFrom from "@/components/form/form/ItemForm/EditItemForm";
import { imageSchema } from "@/schemas/image-schema";
import { imageService } from "@/service/ImageService";
import { itemService } from "@/service/ItemService";
import { error } from "console";
import { redirect } from "next/navigation";


export default async function EditItem({
    params,
}: {
    params: Promise<{ id:string }>
}) {
    const { id } = await params;
    
    if(!id) {
        // if there a empty string go back to stock
        redirect('/stock-items');
    };
    
    const item = await itemService.getById(id);

    if(!item) {
        throw new Error(`Item with id:${id} not found`)
    }

    const imagesId = item.productInfo?.imagesID;

    const images = await imageService.getImagesById(imagesId);
    return (
       <EditFrom id={ id } item={ item } images={ images }/>
    );
}
"use client"
import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import GalleryCard from "@/components/components-cards/GalleryCard";
import ComponentsCard from "@/components/components-cards/ComponentCard";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/select/Select";
import { startTransition, useActionState, useCallback, useEffect, useState } from "react";
import { submitActionFrom } from "@/action/item-action";
import { initialActionState } from "@/schemas/item-schema";
import Button from "@/components/ui/Button/Button";
import InputLabel from "@/components/components-cards/InputLabel";
import { Option } from "@/type/option-type";
import { useItem } from "@/hook/Form-Hook/useForm";
import { getSelectedOption } from "@/utils/options/options";
import Textarea from "../textarea/Textarea"; 
import Dropzone from "@/components/ui/Dropzone/Dropzone";
import { MAX_IMAGE_FILES, TOTAL_SIZE_OF_IMAGES_BYTES } from "@/constants/global";
import { ImageFile } from "@/type/image-types";


const options: Option[]= [
    {
        name: "Unit",
        subOptions: [
            { value: "box", label: "Box" },
            { value: "bag", label: "Bag" },
            { value: "bundle", label: "Bundle" },
        ]
    },
    {
        name: "ItemMasterStatus",
        subOptions: [
            { value: "marketing", label: "Marketing" },
            { value: "template", label: "Template" },
            { value: "development", label: "Development" },
        ]
    },
    {
        name: "Vendor",
        subOptions: [
            { value: "Bingo", label: "bingo" },
        ]
    },
    {
        name: "Brand",
        subOptions: [
            { value: "bingo", label: "Bingo" },
            { value: "adidas", label: "Adidas" },

        ]
    },
];

export default function AddItemFrom() {
    const [state, fromAction] = useActionState(
        submitActionFrom,
        initialActionState
    );

    const {
        form,
        fromValid,
        setForm,
        handleChange,
    } = useItem();

    const [arrayOfImages, setArrayOfImages] = useState<ImageFile[]>([])
    const handleImageChange = useCallback((images: ImageFile[]) => {
        if(!images.length) return;
        setArrayOfImages(images);
    }, [])


    async function generatePresignedURL(file: File, id: string, productImagesID: string){
       
        const responsePresignedURL = await fetch("api/products/image", {
            method: 'PUT',
            body: JSON.stringify({
                imagesID: productImagesID,
                id: id,
                name: file.name,
                filetype: file.type,
                size: file.size,
            }),   
        });
        const { key, error } = await responsePresignedURL.json(); 

        if (!responsePresignedURL.ok){
            throw new Error (error);
        }
        
        return key;
    }

    async function uploadImage(file: File ,id:  string, imageID: string) {

        const formdata =  new FormData();
        formdata.append("file", file);
        formdata.append("id", id);
        formdata.append("imageID", imageID)

        const responseUploadImage = await fetch("api/products/image", {
            method: 'POST',
            body: formdata
        });
        const { error } = await responseUploadImage.json(); 

        if (!responseUploadImage.ok){
            throw new Error (error);
        }
    }

    const handleAction = async(formData: FormData) => {
        

        const productImagesID = crypto.randomUUID()

        const result = await Promise.allSettled(
            arrayOfImages.map(async (image) => {
                const key = await generatePresignedURL(image.File, image.id, productImagesID);

                await uploadImage(image.File, image.id, productImagesID);
                return { 
                    ...image,
                    key,
                }
            })
        );
        // to do change the error handle 
        const error = result.filter((r) => r.status === "rejected");

        if (error.length > 0){
            console.log(`${error.length} failed`, error);
        }

        ///need to filter all of the vales from status and failed images

        const updatedImages = result.flatMap((r) => 
        r.status === "fulfilled" ? [r.value] : [])

        updatedImages.forEach((image) => {
            const img = {
                id: image.id,
                name: image.name,
                key: image.key,
                type: image.type,
            };
            formData.append("images", JSON.stringify(img));
        });

        formData.append("imagesID", productImagesID);

        startTransition(() => {
            fromAction(formData);
        });
    }

    return (
        <form action={handleAction}>
            <PageBreadcrumbNav pageTitle="Add Item" path="inventory\add-item"/>
            <div className="flex flex-col gap-6">
                <ComponentsCard title="Information">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <InputLabel htmlFor="name" value={form.name}>
                                   Name
                                </InputLabel>
                                <Input  id="name" name="name" placeholder="Enter here" min="1" max="20" required
                                onChange={handleChange}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <InputLabel htmlFor="sku" value={form.sku}>
                                    SKU
                                </InputLabel>
                                <Input id="sku" name="sku" placeholder="Enter here" min="1" max="20" required
                                onChange={handleChange}
                                />
                            </div>
                            {/* dropdown*/}
                            <div className="flex flex-col gap-2">
                                <InputLabel htmlFor="unit" value={form.unit}>
                                    Unit
                                </InputLabel>
                                <Select  
                                    id="unit"
                                    name="unit"                               
                                    options={getSelectedOption(options, "Unit")}
                                    placeholder="Select an option"
                                    onChange={handleChange}
                                    required
                                >
                                </Select>
                            </div>
                            {/* dropdown*/}
                            <div className="flex flex-col gap-2 ">
                                <InputLabel htmlFor="itemMasterStatus" value={form.itemMasterStatus}>
                                    ItemMasterStatus
                                </InputLabel>
                                 <Select    
                                    id="itemMasterStatus"
                                    name="itemMasterStatus"                              
                                    options={getSelectedOption(options, "ItemMasterStatus")}
                                    placeholder="Select an option"
                                    onChange={handleChange}
                                >
                                </Select>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-col items-center">
                                <ComponentsCard title="Picture" className="flex flex-col m-0 w-160 h-125">
                                    <Dropzone 
                                        maxSize={TOTAL_SIZE_OF_IMAGES_BYTES} 
                                        maxFiles={MAX_IMAGE_FILES}>
                                    {(files) => <GalleryCard files={files} onImageChange={handleImageChange}/>}
                                    </Dropzone>
                                </ComponentsCard>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="upc">
                                UPC
                            </InputLabel>
                            <Input id="upc" name="upc" placeholder="Enter here" max="12"
                            onChange={handleChange}
                            />
                        </div>
                        {/* dropdown*/}
                        <div className="flex flex-col gap-2">
                            <InputLabel>
                                Vendor
                            </InputLabel>
                            <Select
                                id="vendor"
                                name="vendor"                                 
                                options={getSelectedOption(options, "Vendor")}
                                placeholder="Select an option"
                                onChange={handleChange}
                            ></Select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="ean">
                                EAN
                            </InputLabel>
                            <Input id="ean" name="ean" placeholder="Enter here" min="8" max="13"
                            onChange={handleChange}
                            />
                        </div>
                        {/* dropdown*/}
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="brand">
                                Brand
                            </InputLabel>
                            <Select
                                id="brand"
                                name="brand"                                 
                                options={getSelectedOption(options, "Brand")}
                                placeholder="Select an option"
                                onChange={handleChange}
                            ></Select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="dimension" >
                                Dimension
                            </InputLabel>
                            <Input id="dimension" name="dimension" placeholder="Enter here" max="20" 
                            onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="weight" >
                                Weight
                            </InputLabel>
                            <Input id="weight" name="weight" placeholder="Enter here" max="20"
                            onChange={handleChange}
                            />
                        </div>
                    </div>
                </ComponentsCard>
                <ComponentsCard title="Description">
                    <Textarea 
                        id="description" 
                        name="description"
                        rows={5}
                        maxLength={300}
                        placeholder="Type here"
                    >
                    </Textarea>
                </ComponentsCard>
            </div>
            <Button type="submit" disabled={!fromValid}>
                Select
            </Button>
        </form>
    );
}


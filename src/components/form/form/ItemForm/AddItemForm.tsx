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

import Dropzone from "@/components/ui/Dropzone/Dropzone";
import { MAX_IMAGE_FILES, TOTAL_SIZE_OF_IMAGES_BYTES } from "@/constants/global";
import { useImage } from "@/hook/Form-Hook/useImage";
import { useFormStatus } from "react-dom";
import { redirect } from "next/navigation";
import NumberField from "../../numberfield/NumberField";
import Textarea from "../../textarea/Textarea";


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
    {
        name: "InventoryManagementMethod",
        subOptions: [
            { value: "FIFO", label: "FIFO (First In, First Out)" },
            { value: "LIFO", label: "LIFO (Last In, First Out)" },
            { value: "FEFO", label: "FEFO (First Expired, First Out)" },
            { value: "LEFO", label: "LEFO (Last Expired, First Out)" },
        ]
    },
        {
        name: "Warehouse",
        subOptions: [
            { value: "WH0", label: "Warehouse 1" },
            { value: "WH1", label: "Warehouse 2" },
        ]
    },
];

export default function AddItemForm() {
    const [state, formAction] = useActionState(
        submitActionFrom,
        initialActionState
    );

    const {
        form,
        formValid,
        setForm,
        handleChange,
    } = useItem({   
        name: "",
        sku:  "",
        unit:  "",
        itemMasterStatus: "",
    });

    const {
        arrayOfImages,
        setArrayOfImages,
        generatePresignedURL,
        uploadImage,
        handleImageChange,
    } = useImage();

    const pendingUpload = async () => {

        const result = await Promise.allSettled(
            arrayOfImages.map(async (image) => {

            const {presignedUrl} = await generatePresignedURL(image, image.key!);

            await uploadImage(image.File, presignedUrl);
            })
        );
        // to do change the error handle 
        const error = result.filter((r) => r.status === "rejected");

        if (error.length > 0){
            console.log(`${error.length} failed`, error);
        }
    }

    const handleAction = async(formData: FormData) => {
                
    const productImagesID = crypto.randomUUID();

        if (arrayOfImages.length !== 0) {
            arrayOfImages.forEach((image) => {
                // generate a random key 
                image.key = `images/${productImagesID}/${image.id}.${image.type.split("/")[1]}`;
                const img = {
                    id: image.id,
                    name: image.name,
                    key: image.key,
                    size: image.size,
                    type: image.type,
                };
            formData.append("images", JSON.stringify(img));
        });

        formData.append("imagesID", productImagesID);
        }

        startTransition(() => {
            formAction(formData);
        });

    }


    useEffect( () => {
        if ( state.success ){ 

            // upload image directly to s3 
            pendingUpload();
            redirect('/stock')
        }
    }, [state])

    function SubmitButton({formValid}: {formValid: boolean}) {
        const { pending } = useFormStatus();

        return (
            <Button type="submit" disabled={formValid || pending}>
                Submit
            </Button>
        )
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
                            <Input id="upc" name="upc" placeholder="Enter here" maxLength={12}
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
                            <Input id="ean" name="ean" placeholder="Enter here" min="8" maxLength={13}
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
                <ComponentsCard title="Sales Information">
                  <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl font-extrabold">Sales Information</h2>
                            <InputLabel htmlFor="sellingPrice" >
                                Selling Price
                            </InputLabel>
                            <NumberField id="sellingPrice" name="sellingPrice" placeholder="0.00" step="0.01"
                            onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl font-extrabold">Purchase Information</h2>
                            <InputLabel htmlFor="costPrice" >
                                Cost Price
                            </InputLabel>
                            <NumberField id="costPrice" name="costPrice" placeholder="0.00" step="0.01"
                            onChange={handleChange}
                            />
                        </div>
                </div>
                </ComponentsCard>
                <ComponentsCard title="Inventory Information">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2 ">
                                <InputLabel htmlFor="inventoryLevel" >
                                    Inventory Level
                                </InputLabel>
                                <NumberField id="inventoryLevel" name="inventoryLevel" placeholder="0"
                                onChange={handleChange}
                                />
                            </div>
                            <div className="flex flex-col gap-2 ">
                                <InputLabel htmlFor="reorderPoint" >
                                Reorder Point
                                </InputLabel>
                                <NumberField id="reorderPoint" name="reorderPoint" placeholder="0"
                                onChange={handleChange}
                                />                                
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-col gap-2">
                                <InputLabel htmlFor="IMM">
                                    Inventory Management method
                                </InputLabel>
                                <Select
                                    id="IMM"
                                    name="IMM"                                 
                                    options={getSelectedOption(options, "InventoryManagementMethod")}
                                    placeholder="Select an option"
                                    onChange={handleChange}
                                ></Select>
                            </div>
                        </div>
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl font-extrabold">Inventory Location</h2>
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col gap-2">
                                    <InputLabel htmlFor="warehouse">
                                        Warehouse
                                    </InputLabel>
                                    <Select
                                        id="warehouse"
                                        name="warehouse"                                 
                                        options={getSelectedOption(options, "Warehouse")}
                                        placeholder="Select an option"
                                        onChange={handleChange}
                                    ></Select>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <InputLabel htmlFor="location" >
                                        Location
                                    </InputLabel>
                                    <Input id="location" name="location" placeholder="00-A-00-00" max="20"
                                    onChange={handleChange}
                                    />
                                </div>
                            </div>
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
            <SubmitButton formValid={!formValid}></SubmitButton>
        </form>
    );
}


"use client"

import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import GalleryCard from "@/components/components-cards/GalleryCard";
import ComponentsCard from "@/components/components-cards/ComponentCard";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/select/Select";
import { startTransition, useActionState, useEffect, useState } from "react";
import { initialActionState } from "@/schemas/item-schema";
import Button from "@/components/ui/Button/Button";
import InputLabel from "@/components/components-cards/InputLabel";
import { Option } from "@/type/option-type";
import { useItem } from "@/hook/Form-Hook/useForm";
import { Item } from "@/type/item-types";
import { updateActionFrom } from "@/action/item-action";
import { getSelectedOption } from "@/utils/options/options";

import { useImage } from "@/hook/Form-Hook/useImage";
import { ImageFile } from "@/type/image-types";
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

interface EditFromProp { 
    id: string; 
    item: Item; 
    images: ImageFile[] | null;
}

export default function EditFrom(
    { id, item, images }: EditFromProp) {

    const [state, formAction] = useActionState(
        updateActionFrom.bind(null, id),
        initialActionState
    );
    
    const {
        form,
        formValid,
        setForm,
        handleChange,
        editTextarea,
        handleEditTextarea,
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
        deleteImages,
        fetchKey,
     } = useImage();

    useEffect(() => {
            setForm({
            name: item.name ?? "",
            sku: item.sku ?? "",
            unit: item.unit ?? "",
            itemMasterStatus: item.itemMasterStatus ?? "",
        })
    }, [item, setForm]);

    const [keys, setKey] = useState<(string | undefined)[]>();

    function filterImages() {
        return arrayOfImages.filter((img) => img.File !== undefined);
    }
    const productImagesID = item.productInfo?.imagesID ?? crypto.randomUUID();

    const handleAction = async(formData: FormData) => {
        
        if(arrayOfImages.length !== 0) {
            arrayOfImages.forEach((image) => {
                
                if (!image.key) {
                    image.key = `images/${productImagesID}/${image.id}.${image.type.split("/")[1]}`;
                }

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

        if (item.productInfo?.imagesID) {
        const { keys: fetchKeys } = await fetchKey(item.productInfo?.imagesID);
        setKey(fetchKeys);
        }

        startTransition(() => {
            formAction(formData);
        });
    }


    const pendingUpload = async () => {

        const upload = arrayOfImages.filter((image) => image.File)

        const result = await Promise.allSettled(
            upload.map(async (image) => {

                const { presignedUrl } = await generatePresignedURL(image, image.key!);
                
                uploadImage(image.File, presignedUrl);

                console.log(image)
            })
        );
        
        // to do change the error handle 
        const error = result.filter((r) => r.status === "rejected");

        if (error.length > 0){
            console.log(`${error.length} failed`, error);
        }

        if (keys && item.productInfo?.imagesID) {
        const pendingToDelete = keys.filter(
                (key) => !arrayOfImages.some((img) => img.key === key)
            ) 
        deleteImages(pendingToDelete, item.productInfo?.imagesID);
        }
    }

    useEffect( () => {
        console.log(state)
            if ( state.success ){ 
               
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
            <PageBreadcrumbNav pageTitle="Edit Item" path="inventory\edit-item"/>
            <div className="flex flex-col gap-6">
                <ComponentsCard title="Information">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="id">Id</label>
                                <span id="id">{item?.id}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <InputLabel htmlFor="name" value={form.name}>
                                   Name
                                </InputLabel>
                                <Input  id="name" name="name" defaultValue={item?.name} placeholder="Enter here" min="1" max="20" required
                                onChange={handleChange}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <InputLabel htmlFor="sku" value={form.sku}>
                                    SKU
                                </InputLabel>
                                <Input id="sku" name="sku" defaultValue={item?.sku} placeholder="Enter here" min="1" max="20" required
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
                                    defaultValue={item?.unit}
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
                                    defaultValue={item?.itemMasterStatus}
                                    onChange={handleChange}
                                >
                                </Select>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-col items-center">
                                <ComponentsCard title="Picture" className="m-0 w-130 h-auto">
                                    <GalleryCard files={images} onImageChange={setArrayOfImages} imagesID={productImagesID}/> 
                                </ComponentsCard>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="upc">
                                UPC
                            </InputLabel>
                            <Input id="upc" name="upc" defaultValue={item?.code?.upc} placeholder="Enter here" maxLength={12}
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
                                defaultValue={item?.productInfo?.vendor}
                                onChange={handleChange}
                            ></Select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="ean">
                                EAN
                            </InputLabel>
                            <Input id="ean" name="ean" defaultValue={item?.code?.ean} placeholder="Enter here" min="8" maxLength={13}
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
                                defaultValue={item?.productInfo?.vendor}
                                onChange={handleChange}
                            ></Select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="dimension" >
                                Dimension
                            </InputLabel>
                            <Input id="dimension" name="dimension" defaultValue={item?.physicalInfo?.dimension} placeholder="Enter here" min="1" max="20" 
                            onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="weight" >
                                Weight
                            </InputLabel>
                            <Input id="weight" name="weight" defaultValue={item?.physicalInfo?.weight} placeholder="Enter here" min="1" max="20" 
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
                            <NumberField id="sellingPrice" name="sellingPrice" placeholder="0.00" step="0.01" defaultValue={item.pricingInfo?.sellingPrice}
                            onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl font-extrabold">Purchase Information</h2>
                            <InputLabel htmlFor="costPrice" >
                                Cost Price
                            </InputLabel>
                            <NumberField id="costPrice" name="costPrice" placeholder="0.00" step="0.01" defaultValue={item.pricingInfo?.costPrice}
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
                                <NumberField id="inventoryLevel" name="inventoryLevel" placeholder="0" defaultValue={item.inventoryInfo?.inventoryLevel}
                                onChange={handleChange}
                                />
                            </div>
                            <div className="flex flex-col gap-2 ">
                                <InputLabel htmlFor="reorderPoint" >
                                Reorder Point
                                </InputLabel>
                                <NumberField id="reorderPoint" name="reorderPoint" placeholder="0" defaultValue={item.inventoryInfo?.reorderPoint}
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
                                    defaultValue={item.inventoryInfo?.managementMethod}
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
                                        defaultValue={item.inventoryInfo?.warehouse}
                                        placeholder="Select an option"
                                        onChange={handleChange}
                                    ></Select>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <InputLabel htmlFor="location" >
                                        Location
                                    </InputLabel>
                                    <Input id="location" name="location" placeholder="00-A-00-00" max="20" defaultValue={item.inventoryInfo?.location}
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
                        value={item?.productInfo?.description}
                        disabled={!editTextarea}
                    >
                    </Textarea>
                    <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex w-15 h-10 self-start"
                        onClick={handleEditTextarea}
                            > 
                            {editTextarea ? "Save" : "Edit" }
                    </Button>
                </ComponentsCard>
            </div>
            <SubmitButton formValid={!formValid}></SubmitButton>
        </form>
    );
}
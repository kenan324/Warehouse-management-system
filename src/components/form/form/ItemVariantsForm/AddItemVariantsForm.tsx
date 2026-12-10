"use client"
import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import GalleryCard from "@/components/components-cards/GalleryCard";
import ComponentsCard from "@/components/components-cards/ComponentCard";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/select/Select";
import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import InputLabel from "@/components/components-cards/InputLabel";
import { Option } from "@/type/option-type";
import { useItem } from "@/hook/Form-Hook/useForm";
import { getSelectedOption } from "@/utils/options/options";
import Dropzone from "@/components/ui/Dropzone/Dropzone";
import { MAX_IMAGE_FILES, TOTAL_SIZE_OF_IMAGES_BYTES } from "@/constants/global";
import { useImage } from "@/hook/Form-Hook/useImage";
import { useFormStatus } from "react-dom";
import Textarea from "../../textarea/Textarea";
import AttributesInput from "../../attributes/AttributesInput";
import ItemGroupTable from "../../../table/itemGroupTable/ItemGroupTable";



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

export default function AddItemVariantsForm() {

    const [ name, setName ] = useState("")

    const {
        form,
        formValid,
        setForm,
        handleChange,
        handleChangeOptions,
        attributeOptions
    } = useItem({
        name: "",
        sku:  [],
        unit:  "",
        itemMasterStatus: "",
    });

    const {
        handleImageChange,
    } = useImage();

    const handleAction = async(formData: FormData) => {
    }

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
                                   Item group name
                                </InputLabel>
                                <Input  id="name" name="name" placeholder="Enter here" min="1" max="20" required
                                onChange={(e) => {
                                    handleChange(e);
                                    setName(e.target.value)
                                }}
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
                        {/* dropdown*/}
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="vendor">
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
                    </div>
                </ComponentsCard>
                <ComponentsCard title="Attributes">
                    <div className="w-3xl gap-6">
                        <AttributesInput placeholder="color" id="attributes" options={attributeOptions} onChange={handleChange} onChangeOptions={handleChangeOptions}/>
                    </div>
                </ComponentsCard>
                <ComponentsCard>
                    <ItemGroupTable name={name} options={attributeOptions} onChange={handleChange} onChangeOptions={handleChangeOptions}/>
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


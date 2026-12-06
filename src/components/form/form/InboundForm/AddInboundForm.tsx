"use client"
import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import ComponentsCard from "@/components/components-cards/ComponentCard";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/select/Select";
import { useActionState, useEffect, useState } from "react";
import { submitActionFrom } from "@/action/item-action";
import { initialActionState } from "@/schemas/item-schema";
import Button from "@/components/ui/Button/Button";
import InputLabel from "@/components/components-cards/InputLabel";
import { Option } from "@/type/option-type";
import { useItem } from "@/hook/Form-Hook/useForm";
import { getSelectedOption } from "@/utils/options/options";
import { useFormStatus } from "react-dom";
import { Settings } from "@/icons";
import InboundTable from "@/components/table/InboundTable/InboundTable";
import { purchaseOrderItems } from "@/type/order-type/purchase-order";
import { ReceiptEuro } from "lucide-react";
import { purchaseOrderService } from "@/service/purchaseOrder";

const items : purchaseOrderItems[]= [
    {
        item: {
            id: "1",
            name: "Wireless Bluetooth Headphones",
            sku: "SKU-002",
            itemMasterStatus: "In Stock",
            createdAt: new Date("2025-12-02"),
            unit: "Each"
        },
        order:2
    },
    {
        item: {
            id: "2",
            name: "Espressos Machine",
            sku: "SKU-001",
            itemMasterStatus: "In Stock",
            createdAt: new Date("2023-07-03"),
            unit: "Each"
        },
        order:10
    },
    {
        item: {
            id: "3",
            name: "Coffee mug",
            sku: "SKU-003",
            itemMasterStatus: "In Stock",
            createdAt: new Date("2023-07-03"),
            unit: "Each"
        },
        order:80
    }
]
interface AddInboundFormProp {
    setOptions: Option[]
}

export default function AddInboundForm({setOptions:Options} : AddInboundFormProp) {

    const [inboundItems, setInboundItems] = useState<purchaseOrderItems[]>(items)
    const [options, setOptions] = useState<Option[]>(Options);
    const [state, formAction] = useActionState(
        submitActionFrom,
        initialActionState
    );
    const [vendor_id, setVendor_id] = useState<string>("")
    const [purchaseOrder, setPurchaseOrder] = useState<string>("")

    const {
        form,
        setForm,
        handleChange,
        formValid
    } = useItem({
        vendor: "",
        purchaseOrder: "",
    })

    const handleAction = async(formData: FormData) => {
    }

    const handleClick = () => {

    }

    useEffect(() => {
        const changePurchaseOrder = async () => {
            //local state
            setPurchaseOrder("");
            //form state
            setForm((prev) => ({ ...prev, purchaseOrder: ""}))
            const purchaseOrder = await purchaseOrderService.searchPurchaseOrder(vendor_id);

            const newSubOptions = purchaseOrder.map((PO) => ({
                value: PO.id,
                label: PO.id
            }))

            setOptions((prev) => 
                prev.map((opt) => 
                    opt.name === "purchaseOrder" 
                    ? { ...opt, subOptions: newSubOptions}
                    : opt
                )
            )
        }
        changePurchaseOrder();
    }, [vendor_id])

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
                    <div className="grid grid-cols gap-6 max-w-2/5">
                        {/* dropdown*/}
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="vendor" value={form.vendor}>
                                Vendor
                            </InputLabel>
                            <Select
                                id="vendor"
                                name="vendor"
                                options={getSelectedOption(options, "vendor")}
                                placeholder="Select an option"
                                onChange={(e) => {
                                    handleChange(e);
                                    setVendor_id(e.target.value)
                                }}
                                required
                            ></Select>
                        </div>
                        {/* dropdown*/}
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="purchaseOrder" value={form.purchaseOrder}>
                                Purchase Order
                            </InputLabel>
                            <Select
                                id="purchaseOrder"
                                name="purchaseOrder"  
                                value={purchaseOrder}
                                options={getSelectedOption(options, "purchaseOrder")}
                                placeholder="Select an option"
                                onChange={(e) => {
                                    handleChange(e);
                                    setPurchaseOrder(e.target.value)
                                }}
                                required
                            ></Select>
                        </div>
                        <div className="flex flex-row w-full">
                            <div className="flex flex-col gap-2 w-full">
                                <InputLabel htmlFor="inboundOrder" >
                                    Inbound Order
                                </InputLabel>
                                <div className="relative w-full flex items-center justify-center">
                                    <Input id="inboundOrder" name="inboundOrder" placeholder="Enter here" max="20"
                                    onChange={handleChange}
                                    className="relative w-full pr-12"
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3.5 cursor-pointer hover:text-gray-500"
                                        onClick={handleClick}
                                    >
                                        <Settings
                                        className="w-5 h-5"
                                        />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="receivedDate" >
                                Received Date
                            </InputLabel>
                            <Input id="receivedDate" type="date" name="receivedDate"
                            onClick={(e) => e.currentTarget.showPicker()}
                            onChange={handleChange}
                            />
                        </div>
                    </div>
                </ComponentsCard>
                { inboundItems.length > 0 ? (
                    <ComponentsCard title="Items">
                    <InboundTable
                        tableItem={inboundItems}
                    />
                    </ComponentsCard>
                ) : (
                     <></>
                )}
            </div>
            <SubmitButton formValid={!formValid}></SubmitButton>
        </form>
    );
}


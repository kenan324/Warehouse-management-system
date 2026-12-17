"use client"
import PageBreadcrumbNav from "@/components/components-cards/PageBreadcrumbNav";
import ComponentsCard from "@/components/components-cards/ComponentCard";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/select/Select";
import { startTransition, useActionState, useEffect, useState } from "react";
import Button from "@/components/ui/Button/Button";
import InputLabel from "@/components/components-cards/InputLabel";
import { Option } from "@/type/option-type";
import { useItem } from "@/hook/Form-Hook/useForm";
import { getSelectedOption } from "@/utils/options/options";
import { useFormStatus } from "react-dom";
import { Settings } from "@/icons";
import InboundTable from "@/components/table/InboundTable/InboundTable";
import { purchaseOrder } from "@/type/order-type/purchase-order";
import { purchaseOrderService } from "@/service/purchaseOrder";
import { inboundOrderService } from "@/service/inboundOrder";
import InboundOrderModal from "@/components/components-cards/modal/components/inboundOrderModal";
import { submitInboundOrderAction } from "@/action/inbound-order";
import { initialInboundOrderState } from "@/schemas/inboundOrder-schema";
import { redirect } from "next/navigation";


interface AddInboundFormProp {
    setOptions: Option[]
}

export default function AddInboundForm({setOptions:Options} : AddInboundFormProp) {

    const [options, setOptions] = useState<Option[]>(Options);
    const [state, formAction] = useActionState(
        submitInboundOrderAction,
        initialInboundOrderState
    );
    const [vendor_id, setVendor_id] = useState<string>("")
    const [purchaseOrder_id, setPurchaseOrder_id] = useState<string>("")
    const [purchaseOrder, setPurchaseOrder] = useState<purchaseOrder | undefined>(undefined)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [inboundOrder_id, setInboundOrder_id] = useState<string>("")

    const {
        form,
        setForm,
        handleChange,
        formValid
    } = useItem({
        vendor: "",
        purchaseOrder: "",
        inboundOrder: "",
    })

    const handleAction = async(formData: FormData) => {
        startTransition(() => {
            formAction(formData);
            localStorage.removeItem("draftInboundOrder")
        });
    }

    const handleClick = () => {
        setIsModalOpen((prev) => !prev)
    }
    
    const handleChangePurchaseOrder = (e: React.ChangeEvent<HTMLSelectElement>) => {
        handleChange(e);
        setPurchaseOrder_id(e.target.value)
    }

    const handleChangeInboundOrder = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleChange(e);
        setInboundOrder_id(e.target.value)
    }

    const handleInboundOrderAction = (id: string) => {
        setInboundOrder_id(id);

        setForm((prev) => ({
            ...prev,
            inboundOrder: id
        }))
    }

    useEffect(() => {
        const changePurchaseOrderOption = async () => {
            // clear PO value in input
            setPurchaseOrder(undefined)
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
        changePurchaseOrderOption();
    }, [vendor_id])

    useEffect(() => {
        if (!purchaseOrder_id) {
            setPurchaseOrder(undefined)
            return
        }
        const changePurchaseOrder = async() => {
            const purchaseOrder = await purchaseOrderService.getPurchaseOrderById(purchaseOrder_id)
            
            if (purchaseOrder === null) return
                
            setPurchaseOrder(purchaseOrder)
        }
        changePurchaseOrder()
    }, [purchaseOrder_id])
 
    useEffect(() => {
        let flag = false

        const  getInboundOrderId = async () => {
            const id = await inboundOrderService.getInboundOrderId();

            if (!flag) handleInboundOrderAction(id);
        }
        getInboundOrderId()

        return () => { flag = true }
    }, [])


    // check does the purchaseOrderItems has a value 
    const hasItems = Object.keys(purchaseOrder?.purchaseOrderItems ?? {}).length > 0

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
                                value={purchaseOrder?.id}
                                options={getSelectedOption(options, "purchaseOrder")}
                                placeholder="Select an option"
                                onChange={handleChangePurchaseOrder}
                                required
                            ></Select>
                        </div>
                        <div className="flex flex-row w-full">
                            <div className="flex flex-col gap-2 w-full">
                                <InputLabel htmlFor="inboundOrder" value={form.inboundOrder}>
                                    Inbound Order
                                </InputLabel>
                                <div className="relative w-full flex items-center justify-center">
                                    <Input id="inboundOrder" name="inboundOrder" placeholder="Enter here" max="20"
                                    value={inboundOrder_id}
                                    onChange={handleChangeInboundOrder}
                                    className="relative w-full pr-12"
                                    required
                                    readOnly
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
                            <InboundOrderModal
                            open={isModalOpen}
                            onOpenChange={handleClick}
                            inboundOrderId={handleInboundOrderAction}
                            />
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
                { hasItems && (
                    <ComponentsCard title="Items">
                        <InboundTable
                        items={purchaseOrder?.purchaseOrderItems ?? []}
                        />
                    </ComponentsCard>
                )}
            </div>
            <SubmitButton formValid={!formValid}></SubmitButton>
        </form>
    );
}


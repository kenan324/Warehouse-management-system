import AddInboundForm from "@/components/form/form/InboundForm/AddInboundForm";
import { purchaseOrderService } from "@/service/purchaseOrder";
import { vendorService } from "@/service/VendorService";
import { Option } from "@/type/option-type";

export default async function AddInbound() {

    const vendor = await vendorService.getVendorList()

    const purchaseOrder = await purchaseOrderService.getPurchaseOrderList()

    const options: Option[]= [
        {
            name: "vendor",
            subOptions: vendor.map(item => ({
                value: item.id,
                label: item.name
            }))
        },
        {
        name: "purchaseOrder",
            subOptions: purchaseOrder.map(PO => ({
                value: PO.id,
                label: PO.id, // for now let it be the same value 
            }))
        },
    ];

    return (
        <AddInboundForm setOptions={options} ></AddInboundForm>
    );
}

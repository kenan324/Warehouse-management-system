
import { inboundOrderService } from "@/service/inboundOrder";
import GenerateID_Modal from "../generate_id_Modal/GenerateID_Modal";
import { useEffect, useState } from "react";
import { exists } from "firebase/firestore/pipelines";



interface inboundOrderModalProps {
open: boolean;
onOpenChange: (open: boolean) => void;
inboundOrderId: (id: string) => void;
}

const InboundOrderModal: React.FC<inboundOrderModalProps> = ({
open,  
onOpenChange,  
inboundOrderId
}) => {


    const [isIdValid, setIsIdValid] = useState<boolean | null>(null)

    const [inputId, setInputId] = useState<string>("")

    useEffect(() => {
        if (!open) {
            setIsIdValid(null);
            return
        };
        setIsIdValid(true)

        const checkIdValid = async () => {
            const exist = await inboundOrderService.doesIdExist(inputId);
            setIsIdValid(exist);
        }
        checkIdValid();
    }, [open, inputId])

    return(
       <GenerateID_Modal 
            open={open}
            onOpenChange={onOpenChange}
            onIdChange={setInputId}
            onSave={inboundOrderId}
            isIdValid={isIdValid}
        />
    )
}
export default InboundOrderModal;
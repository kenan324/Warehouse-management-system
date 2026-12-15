import Input from "@/components/form/input/InputField";
import { Dialog, DialogContent } from "@/components/ui/Dialog/dialog";
import { cn } from "cn";
import InputLabel from "../../InputLabel";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface GenerateIdModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSave: (id: string) => void;
    onIdChange?: (id: string) => void;
    isIdValid?: boolean | null;
}

/* 
<Input  id="prefix" name="prefix-id" placeholder="Like PO" min="1" max="20" required
    className="bg-[#eeeaea]"
                        
    for some reason bg has to be darker than the form inputs
    , even though the have they have the same css style*
            
*/
interface ID {
    prefix: string,
    suffix: string,
}

const GenerateID_Modal: React.FC<GenerateIdModalProps> = ({
    open,
    onOpenChange,
    onSave,
    onIdChange,
    isIdValid: valid,
}) => {

    const [idPart, setIdPart] = useState<ID>({
        prefix: "",
        suffix: "",
    });

    const [isIdValid, setIsIdValid] = useState<boolean>();

    const handleCancel = () => {
        onOpenChange(false)
    }

    const handleSave = () => {
        onSave(`${idPart.prefix}-${idPart.suffix}`)
    }

    const handlePrefixChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        
        setIdPart((prev) => ({
            ...prev,
            prefix : value
        }))
    }

    const handleSuffixChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        if(/^\d*$/.test(e.target.value)) {
             setIdPart((prev) => ({
            ...prev,
            suffix : value
            }))
        }
    }

    useEffect(() => {
        //check does id exist in db
        onIdChange?.(`${idPart.prefix}-${idPart.suffix}`)
    }, [idPart.prefix, idPart.suffix])

    useEffect(() => {
        setIsIdValid(valid ?? true)
    }, [valid])

    const isInputValid = !Object.values(idPart)
    .filter(v => typeof v === "string")
    .every(v => v.trim().length > 0)

    return(
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent  className={cn(`flex flex-col w-130! h-67.5! max-h-none! max-w-none! overflow-hidden p-0 gap-0 rounded-2xl border border-gray-200 bg-white`)}>
                <p className={` text-xl m-2 pl-2 pr-2 mb-2 pb-1 border-b border-gray-400`}
                >Configure your purchaseOrder ID </p>
                <div className="flex flex-1 m-2 flex-col border-b border-gray-400">
                    <p className={`min-h-7 text-lg ml-1 text-red-500 `}>
                    {isIdValid ? `*Id already exist` : ""}
                    </p>
                    <div className=" flex flex-row gap-5 m-1">
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="prefix-id" value={idPart.prefix}>
                            Prefix
                            </InputLabel>
                            <Input  
                                id="prefix" 
                                name="prefix-id" 
                                value={idPart.prefix}
                                onChange={handlePrefixChange}
                                placeholder="Like PO" 
                                min="1" 
                                max="20" 
                                className="bg-[#eeeaea]"
                                required
                            />
                        </div>
                        <div className="flex justify-center items-center">
                            <p className="text-lg">-</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InputLabel htmlFor="suffix-id" value={idPart.suffix}>
                            Numeric
                            </InputLabel>
                            <Input  
                                id="suffix" 
                                name="suffix-id" 
                                inputMode="numeric"
                                value={idPart.suffix}
                                onChange={handleSuffixChange}
                                placeholder="Enter here" 
                                maxLength={12}
                                min={1}
                                className="bg-[#eeeaea]"
                                required
                            />
                        </div>
                    </div>
                </div>
                <div className="mb-3 ml-3">
                    <div className="flex gap-3 items-center">
                        <Button 
                        size="lg"
                        className={"bg-[#0A66C2]  text-white hover:bg-[#16437E] focus:bg-[#16437E] active:bg-[#09223b] active:text-white/70"}
                        onClick={handleSave}
                        disabled={isInputValid || isIdValid}
                        >
                            Save
                        </Button>
                        <Button 
                        size="lg" 
                        variant="outline"
                        onClick={handleCancel}
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
export default GenerateID_Modal;
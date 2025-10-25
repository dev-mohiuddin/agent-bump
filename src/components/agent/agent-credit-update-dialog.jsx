import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Input } from "../common/Input";
import { useEffect, useState } from "react";
import { updateUserCredit } from "@/api/user";
import { useToast } from "@/hooks/use-toast";

export function AgentCreditDialog({ isOpen, onClose, activeAgent, fetchAgent }) {
const [credit, setCredit] = useState(0)
const [reason, setReason] = useState("")
const [error, setError] = useState(false)
const [errorR, setErrorR] = useState(false)
const { toast } = useToast()



  function submit(){

    if(activeAgent?.credit - (-credit) <0){
      return;
    }

    if(reason == ""){
      setErrorR(true)
      return;
    }

    onClose(false)

    function isValidCredit(value) {
      return Number.isInteger(value) && value !== 0;
    }

    if(isValidCredit(Number(credit))){
        setError(false);

        updateUserCredit(activeAgent?._id, {amount:credit, reason}).then(data=>{

            setError(false);
            setCredit(0);
            fetchAgent();
            toast({
              title: `The agent credit is updated successfully.} `,
              variant: "success",
            });

        })
    }else{
        setError(true);
        toast({
          title: `Invalid credit!`,
          variant: "destructive",
        });
    }

  }
  
  
  useEffect(()=>{
    setCredit(0);
    setReason("")
    setError(false);
    setErrorR(false)
  }, [])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium flex gap-6">
           <span> Current Credit : {activeAgent?.credit}</span>
           <span> Updated Credit : {activeAgent?.credit - (-credit)}</span>
          </DialogTitle>
          <Separator className="mt-4" />
          <div>
            <div
              className="flex flex-col gap-5 mt-5"
            >

            <Input
            type="number"
                name="credit"
                placeholder={"Enter credit"}
                value={credit}
                onChange={(e)=> setCredit(e.target.value)}
                required
            />
            <Input
                name="reason"
                placeholder={"Enter reason"}
                value={reason}
                onChange={(e)=> setReason(e.target.value)}
                required
            />
              {
                errorR  && <div className=" text-sm text-red-500">Reason is required!</div>
              }
              {
                error  && <div className=" text-sm text-red-500">Credit must be a non-zero integer—positive or negative values are allowed!</div>
              }
              {
                (activeAgent?.credit - (-credit) < 0) && <div className=" text-sm text-red-500">Total Credit must be positive!</div>
              }
            <div className=" flex gap-4">
                <button onClick={ ()=> onClose(false) } className=" w-full py-2 rounded-sm bg-green-500 text-white">Cancel</button>
                <button onClick={submit} className=" w-full bg-red-500 py-2 rounded-sm text-white">Submit</button>
            </div>

            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}



export default AgentCreditDialog;
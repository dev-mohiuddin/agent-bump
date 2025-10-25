import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Input } from "../common/Input";
import { useEffect, useState } from "react";
import { updateUserStatus } from "@/api/user";
import { useToast } from "@/hooks/use-toast";

export function AgentStatusDialog({ isOpen, onClose, activeAgent, fetchAgent }) {
const [reason, setReason] = useState("")
const [error, setError] = useState(false)
const { toast } = useToast()



  function submit(){

    

    if(reason == ""){
      setError(true);
      return;
    }

    onClose(false)

    if(reason != ""){
        setError(false);

        updateUserStatus(activeAgent?._id, {reason, status: !activeAgent?.isActive}).then(data=>{

            setError(false);
            setReason("");
            fetchAgent();
            toast({
              title: `The agent is now ${(!activeAgent?.isActive  == true)? "active" : "inactive"} `,
              variant: "success",
            });

        })
    }else{
        setError(true);
        toast({
          title: `Failed ${(!activeAgent?.isActive  == true)? "active" : "inactive"} the agent!`,
          variant: "destructive",
        });
    }

  } 

    useEffect(()=>{ 
      setReason("");
      setError(false);
    }, [])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="py-5 flex flex-col">
          <DialogTitle className="text-lg absolute top-4 font-medium">
            {!!activeAgent.isActive == true? "Do you wanted to inactive this agent?": "Do you wanted to active this agent?"}
          </DialogTitle>
          <Separator className="mt-4" />
          <div>
            <div
              className="flex flex-col gap-5 mt-5"
            >

            <Input
                name="reason"
                placeholder={"Enter reason"}
                value={reason}
                onChange={(e)=> setReason(e.target.value)}
                required
            />
              {
                error  && <div className=" text-sm text-red-500">Reason is required!</div>
              }
            <div className=" flex gap-4">
                <button onClick={ ()=> onClose(false) } className=" w-full py-2 rounded-sm bg-green-500 text-white">No</button>
                <button onClick={submit} className=" w-full bg-red-500 py-2 rounded-sm text-white">Yes</button>
            </div>

            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}



export default AgentStatusDialog;
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PaymentFailed() {

  const navigate = useNavigate()
  const errorDetails = {
    reason: "Insufficient funds or card declined.",
    transactionId: "TXN-839203480",
    time: new Date().toLocaleString(),
  };

  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-white to-red-50 dark:from-background dark:to-red-950 px-4">
      <Card className="max-w-lg w-full p-8 shadow-xl rounded-2xl border-2 border-red-400/30 bg-white dark:bg-zinc-900">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="bg-red-100 dark:bg-red-900/30 rounded-full p-4">
            <XCircle className="text-red-600 w-14 h-14" />
          </div>

          <h1 className="text-3xl font-semibold text-red-700 dark:text-red-400">
            Payment Failed
          </h1>
          <p className="text-muted-foreground max-w-md">
            Unfortunately, your payment could not be processed. Please review the error below or try again using a different payment method.
          </p>

          {/* <div className="w-full bg-muted/40 rounded-md px-6 py-4 text-left space-y-2 text-sm shadow-sm border dark:border-zinc-700">
            <p>
              <span className="font-medium">Transaction ID:</span>{" "}
              {errorDetails.transactionId}
            </p>
            <p>
              <span className="font-medium">Date:</span> {errorDetails.time}
            </p>
            <p>
              <span className="font-medium text-red-600">Error:</span>{" "}
              {errorDetails.reason}
            </p>
          </div> */}

          <div className="flex gap-3 w-full max-w-xs mt-4">
            <Button
              variant="outline"
              className="w-full"
            onClick={()=>navigate("/dashboard")}
            >
              ← Go Home
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default PaymentFailed;

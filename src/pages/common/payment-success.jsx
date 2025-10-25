import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const navigate = useNavigate()
  const transaction = {
    id: "TXN-8237492837",
    date: new Date().toLocaleString(),
    amount: "$49.00",
    method: "Credit Card (Visa)",
  };

  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-white to-muted/40 dark:from-background dark:to-muted/20 px-4">
      <Card className="max-w-lg w-full p-8 shadow-xl rounded-2xl border-2 border-green-500/20 bg-white dark:bg-zinc-900">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="bg-green-100 dark:bg-green-900/20 rounded-full p-4">
            <CheckCircle2 className="text-green-600 w-14 h-14" />
          </div>

          <h1 className="text-3xl font-semibold text-green-700 dark:text-green-400">
            Payment Successful
          </h1>
          <p className="text-muted-foreground max-w-md">
            Thank you for your purchase! We’ve sent a receipt to your email and your transaction details are listed below.
          </p>

          {/* <div className="w-full bg-muted/40 rounded-md px-6 py-4 text-left space-y-2 text-sm shadow-sm border dark:border-zinc-700">
            <p><span className="font-medium">Transaction ID:</span> {transaction.id}</p>
            <p><span className="font-medium">Date:</span> {transaction.date}</p>
            <p><span className="font-medium">Amount:</span> {transaction.amount}</p>
            <p><span className="font-medium">Payment Method:</span> {transaction.method}</p>
          </div> */}

          <Button
            variant="outline"
            className="mt-4 w-full max-w-xs"
            onClick={()=>navigate("/dashboard")}
          >
            ← Go Home
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default PaymentSuccess;

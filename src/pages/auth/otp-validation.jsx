import React, { useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { otpVerify } from "@/api/user";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { resendCode } from "@/api/user";

function OtpValidation() {
  const location = useLocation();
  const email = location.state?.email || "";
  const [otp, setOtp] = useState("");
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const navigate = useNavigate();

  console.log(email);

  const handleVerify = async () => {
    if (otp.length < 6) {
      toast({ title: "OTP incomplete", variant: "destructive" });
      return;
    }

    try {
      setLoading(true);
      const res = await otpVerify(otp);
      console.log(res);
      if (res.status) {
        toast({
          title: "OTP Verified Successfully",
          description: "You can now log in to your account.",
          variant: "success",
        });
        navigate("/auth/login");
      } else {
        toast({ title: "Invalid OTP, try again", variant: "destructive" });
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      const data = await resendCode(email);
      if (data?.status) {
        toast({ title: "OTP resent to your email." });
        setOtp("");
      }else{
        toast({
          title : "Somthing is wrong!"
        })
      }
    } catch (error) {
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-color4 dark:bg-black/20 p-4">
      <Card className="max-w-md w-full p-8 shadow-lg dark:bg-black rounded-2xl">
        <div className="space-y-4 text-center">
          <h2 className="text-xl font-bold">OTP Verification</h2>
          <p className="text-sm text-muted-foreground">
            A 6‑digit code was sent to your phone/email. Please enter it below.
          </p>

          <Label>Enter OTP</Label>
          <div className="flex justify-center items-center">
            <InputOTP
              value={otp}
              onChange={(value) => setOtp(value)}
              maxLength={6}
              className="justify-center"
            >
              <InputOTPGroup>
                {Array.from({ length: 6 }).map((_, i) => (
                  <InputOTPSlot key={i} index={i} />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>

          <div className="flex flex-col space-y-2">
            <Button isLoading={loading} onClick={handleVerify}>
              Verify OTP
            </Button>
            <Button
              isLoading={resendLoading}
              variant="outline"
              onClick={handleResend}
            >
              Resend OTP
            </Button>
            <Button variant="ghost" onClick={() => history.back()}>
              ← Go Back
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default OtpValidation;

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { logo } from "@/assets";
import { forgetPassword } from "@/api/user";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await forgetPassword(data);
      if (response.status) {
        toast({
          title: response.message || "Code sent Success.",
        });
        navigate("/auth/reset-password/validation");
      } else {
        toast({
          title: response.message || "Somthing went wrong!",
        });
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center bg-color4 dark:bg-black/20 justify-center h-screen">
      <div className="max-w-lg w-full rounded-lg bg-white dark:bg-black p-6">
        <img src={logo} alt="logo" className="h-10 w-10 rounded-md mb-4" />

        <div className="py-2">
          <h2 className="text-2xl font-bold mb-1">Forgot your password?</h2>
          <h3 className="text-sm">
            We’ll send you a code to reset your password.
          </h3>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          {/* Email */}
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Email"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            isLoading={loading}
            type="submit"
            className="w-full bg-color1 text-white"
          >
            Send Reset Code
          </Button>

          {/* Back to Login */}
          <p className="text-sm text-center mt-4">
            Remembered your password?{" "}
            <Link
              to="/auth/login"
              className="text-color6 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

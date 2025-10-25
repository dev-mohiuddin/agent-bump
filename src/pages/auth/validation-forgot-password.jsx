import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { logo } from "@/assets";
import { resetPasswordValidation } from "@/api/user";
import { useState } from "react";

const formSchema = z
  .object({
    code: z.string().min(6, "Please enter the code sent to your email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[0-9]/, "Password must include at least one number")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must include at least one special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function ValidationForgotPassword() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loadind, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await resetPasswordValidation({
        code: data.code,
        password: data.password,
      });

      if (response.status) {
        toast({
          title: response.message || "Password reset successful!",
        });
        navigate("/auth/login");
      } else {
        toast({
          title: response.message || "Something went wrong!",
        });
      }
    } catch (error) {
      toast({
        title: "An error occurred!",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center bg-color4 dark:bg-black/20 justify-center h-screen">
      <div className="max-w-lg w-full rounded-lg bg-white dark:bg-black p-6">
        <img src={logo} alt="logo" className="h-10 w-10 rounded-md mb-4" />

        <div className="py-2">
          <h2 className="text-2xl font-bold mb-1">Reset your password</h2>
          <h3 className="text-sm">
            Enter the code sent to your email and set a new password.
          </h3>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          {/* Code */}
          <div>
            <Label htmlFor="code">Code</Label>
            <Input
              id="code"
              type="text"
              placeholder="Enter code"
              {...register("code")}
            />
            {errors.code && (
              <p className="text-red-500 text-sm mt-1">{errors.code.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password">New Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="New Password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button isLoading={loadind} type="submit" className="w-full bg-color1 text-white">
            Reset Password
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

export default ValidationForgotPassword;

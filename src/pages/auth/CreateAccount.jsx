import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { logo } from "@/assets";
import { useToast } from "@/hooks/use-toast";
import { registerUser } from "@/api/user";
import { useNavigate } from "react-router-dom";

const formSchema = z.object({
  name: z.string().min(1, "Full Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Phone number is required"),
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
  isActive: z
    .boolean({
      required_error: "Status is required",
      invalid_type_error: "Status must be Active or Inactive",
    })
    .default(true),
  role: z.enum(["agent"]).default("agent"),
  theme: z.enum(["light", "dark"]).default("light"),
  photo: z
    .string()
    .url()
    .default("https://www.w3schools.com/howto/img_avatar.png"),
  agree: z.boolean().refine((val) => val === true, {
    message: "You must accept the Terms and Conditions",
  }),
});

export default function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      role: "agent",
      isActive: true,
      theme: "light",
      photo: "https://www.w3schools.com/howto/img_avatar.png",
      agree: false,
    },
  });

  useEffect(() => {
    setValue("role", "agent");
  }, []);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await registerUser(data);
      if (res.status) {
        toast({
          title: "Account created successfully",
          description: "Please verify your OTP",
          variant: "success",
        });
        navigate("/auth/otp");
      } else {
        toast({
          title: res.message || "Failed to account create!",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error(
        "[CreateAccount.jsx onSubmit] Error dispatching registerUser:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center bg-color4 dark:bg-black/20  justify-center h-screen">
      <div className="max-w-lg w-full rounded-lg bg-white dark:bg-black p-6">
        <img src={logo} alt="logo" className="h-10 w-10 rounded-md mb-4" />

        <div className="py-2">
          <h2 className="text-2xl font-bold mb-1">Create an account</h2>
        </div>

        <form
          data-testid="register-form"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 mt-4"
        >
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="Enter full name"
            />
            {errors.name && (
              <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              type="email"
              id="email"
              {...register("email")}
              placeholder="Enter email address"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              type="tel"
              id="phone"
              {...register("phone")}
              placeholder="Enter phone number"
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                id="password"
                {...register("password")}
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff className="" /> : <Eye className="" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Agree to Terms */}
          <div className="flex items-center space-x-2">
            <Controller
              name="agree"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="agree"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                />
              )}
            />
            <Label className="flex items-center gap-2" htmlFor="agree">
              I agree to the{" "}
              <Link
                to="/terms-conditions"
                className="cursor-pointer hover:underline text-blue-600"
              >
                Terms and Conditions
              </Link>
            </Label>
          </div>
          {errors.agree && (
            <p className="text-red-500 text-sm mt-1">{errors.agree.message}</p>
          )}

          {/* Submit */}
          <Button
            isLoading={loading}
            data-testid="register-submit-button"
            type="submit"
            className="w-full bg-color1 text-white"
          >
            Create Account
          </Button>

          {/* Login link */}
          <p className="text-sm text-center pt-2">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-blue-500 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

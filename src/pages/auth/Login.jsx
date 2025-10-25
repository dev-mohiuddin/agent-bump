import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { logo } from "@/assets";
import { signInUser } from "@/redux/slice/user/auth-user";
import { useDispatch } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff} from "lucide-react";

const formSchema = z.object({
  email: z.string().email("Enter a valid email"),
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
  remember: z.boolean().optional(),
});

function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const dispatch = useDispatch();
  // Handle form submission
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const onSubmit = (formData) => {
    setLoading(true);
    dispatch(signInUser(formData))
      .then((data) => {
        console.log(data);
        if (data?.payload?.status) {
          setLoading(false);
          navigate("/dashboard");
          toast({
            title: `Login successfully ${data.payload.user.name}`,
            variant: "success",
          });
        } else {
          if (data?.payload?.verified === false) {
            toast({
              title: "Account not verified",
              description: "Please verify your email with the OTP sent.",
              variant: "warning",
            });
            navigate("/auth/otp", {
              state: {
                email: formData.email,
              },
            });
            return null;
          }
          toast({
            title: `${data?.payload?.message}`,
            variant: "destructive",
          });
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("[Login.jsx onSubmit] Catch block error:", err);
        setLoading(false);
        toast({
          title: "Somthing went wrong!",
          variant: "destructive",
        });
      });
  };

  return (
    <div className="flex items-center bg-color4 dark:bg-black/20 justify-center h-screen">
      <div className="max-w-lg w-full rounded-lg bg-white dark:bg-black p-6">
        <img src={logo} alt="logo" className="h-10 w-10 rounded-md mb-4" />

        <div className="py-2">
          <h2 className="text-2xl font-bold mb-1">Welcome Back!</h2>
          <h3 className="text-sm text-muted-foreground">
            Enter your email and password to continue
          </h3>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 mt-4"
          data-testid="login-form"
        >
          {/* Email */}
          <div className="space-y-1">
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

          {/* Password */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <Label htmlFor="password">Password</Label>
              <Link
                to="/auth/forgot-password"
                className="text-sm text-blue-600 font-medium hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={`${showPass ? "text" : "password"}`}
                placeholder="Password"
                {...register("password")}
              />
              {showPass ? <EyeOff onClick={()=>setShowPass(false)} className="absolute top-2 right-2 cursor-pointer" />: <Eye onClick={()=>setShowPass(true)} className="absolute top-2 right-2 cursor-pointer" />}
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember */}
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" {...register("remember")} />
            <Label htmlFor="remember">Remember me</Label>
          </div>

          {/* Submit */}
          <Button
            isLoading={loading}
            type="submit"
            className="w-full bg-color1 text-white"
            data-testid="login-button"
          >
            Login
          </Button>

          {/* Register Link */}
          <p className="text-sm text-center mt-2">
            Don’t have an account?{" "}
            <Link
              to="/auth/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

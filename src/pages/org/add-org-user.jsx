import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Upload, Loader2 } from "lucide-react";
import PhotoUpload from "@/components/common/photo-upload";
import { Link, useNavigate } from "react-router-dom";
import { getAllOrg } from "@/api/org";
import { addUser } from "@/api/user";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Zod Schema
const schema = z.object({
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
  organization: z.string().min(1, "Organization Name is required"),
  role: z
    .enum(["org-admin"], {
      required_error: "Role is required",
    })
    .default("org-admin"),
  isActive: z
    .boolean({
      required_error: "Status is required",
      invalid_type_error: "Status must be Active or Inactive",
    })
    .default(true),
  theme: z.enum(["light", "dark"]).default("light"),
  photo: z
    .string()
    .url()
    .default("https://www.w3schools.com/howto/img_avatar.png"),
});

function AddOrgUser() {
  const [allOrg, setAllOrg] = useState([]);

  const [showPassword, setShowPassword] = useState(false);
  const [photo, setphoto] = useState(null);
  const [orgLoad, setOrgLoad] = useState(false);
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
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      organization: "",
      role: "org-admin",
      isActive: true,
      theme: "light",
      photo: "https://www.w3schools.com/howto/img_avatar.png",
    },
  });

  const fetchOrg = async () => {
    try {
      setOrgLoad(true);
      const res = await getAllOrg();
      if (res.status) {
        setAllOrg(res.organizations);
      }
    } catch (error) {
      console.error("Failed to fetch orgs", error);
    } finally {
      setOrgLoad(false);
    }
  };

  useEffect(() => {
    fetchOrg();
  }, []);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await addUser(data);
      console.log(response);
      if (response.status) {
        toast({
          title: "Agent added successfully!",
          variant: "success",
        });
        navigate("/org-user");
      } else {
        toast({
          title: response.message || "Failed to add Agent",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error adding Agent:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setphoto(reader.result);
        setValue("photo", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container py-4 min-h-screen flex justify-center items-center">
      <Card className="w-full max-w-2xl p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center">
          Add Organization User
        </h2>

        <PhotoUpload
          photo={photo}
          onChange={(result) => {
            setphoto(result);
            setValue("photo", result);
          }}
        />

        <form
          className="space-y-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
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
            <Label htmlFor="organization">Organization</Label>
            <Controller
              control={control}
              name="organization"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a organization" />
                  </SelectTrigger>
                  <SelectContent>
                    {orgLoad &&
                      Array(5)
                        .fill(null)
                        .map((_, i) => (
                          <SelectItem key={i} value={`loading-${i}`} disabled>
                            Loading...
                          </SelectItem>
                        ))}
                    {allOrg?.map((item, val) => {
                      return (
                        <SelectItem key={val} value={item?._id}>
                          {item?.companyName}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.organization && (
              <p className="text-sm text-red-500 mt-1">
                {errors.organization.message}
              </p>
            )}
          </div>

          {/* <div>
            <Label htmlFor="role">Role</Label>
            <Controller
              control={control}
              name="role"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="org-admin">ORG Admin</SelectItem>
                    <SelectItem value="owner">Owner</SelectItem>
                    <SelectItem value="agent">Agent</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.role && (
              <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>
            )}
          </div> */}

          <div>
            <Controller
              control={control}
              name="isActive"
              render={({ field }) => (
                <Select
                  onValueChange={(value) => field.onChange(value === "true")}
                  value={String(field.value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a Role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Active</SelectItem>
                    <SelectItem value="false">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.isActive && (
              <p className="text-sm text-red-500 mt-1">
                {errors.isActive.message}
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
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center gap-5">
            <Link className="w-full" to="/org-user">
              <Button className="w-full" variant="destructive">
                Cancel
              </Button>
            </Link>
            <Button isLoading={loading} className="w-full" type="submit">
              Add user
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default AddOrgUser;

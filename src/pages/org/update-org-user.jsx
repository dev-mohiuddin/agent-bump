import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import PhotoUpload from "@/components/common/photo-upload";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUser } from "@/api/user";

const schema = z.object({
  name: z.string().min(1, "Full Name is required"),
  phone: z.string().min(7, "Phone number is required"),
  theme: z.enum(["light", "dark"]).default("light"),
  isActive: z.boolean({
    required_error: "Status is required",
    invalid_type_error: "Status must be Active or Inactive",
  }).default(true),
});

function UpdateOrgUser() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [photo, setPhoto] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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
      phone: "",
      theme: "light",
      isActive: true,
    },
  });

  const user = location.state?.user;

  useEffect(() => {
    if (!user) {
      toast({
        title: "Invalid access! Please select a user to edit.",
        variant: "destructive",
      });
      navigate("/org-user");
    } else {
      setValue("name", user.name);
      setValue("phone", user.phone);
      setValue("theme", user.theme);
      setValue("isActive", user.isActive);
      setPhoto(user.photo);
    }
  }, [user, navigate, setValue, toast]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await updateUser({ ...data, photo }, id);
      if (res.status) {
        toast({
          title: "User updated successfully!",
          variant: "success",
        });
        navigate("/org-user");
      } else {
        toast({
          title: res.message || "Update failed",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Update error:", error);
      toast({
        title: "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4 h-full flex justify-center items-center">
      <Card className="w-full max-w-2xl p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center">Update Org Admin User</h2>

        <PhotoUpload
          photo={photo}
          onChange={(result) => {
            setPhoto(result);
          }}
        />

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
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
            <Label htmlFor="phone">Phone Number</Label>
            <Input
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
            <Controller
              control={control}
              name="theme"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.theme && (
              <p className="text-sm text-red-500 mt-1">{errors.theme.message}</p>
            )}
          </div>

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
                    <SelectValue placeholder="Select Status" />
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

          <div className="flex justify-between items-center gap-5">
            <Link className="w-full" to="/org-user">
              <Button className="w-full" variant="destructive">
                Cancel
              </Button>
            </Link>
            <Button isLoading={loading} className="w-full" type="submit">
              Update User
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default UpdateOrgUser;

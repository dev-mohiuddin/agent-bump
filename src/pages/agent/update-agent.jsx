import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { updateUser } from "@/api/user";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Phone is required"),
  theme: z
    .enum(["light", "dark"], { required_error: "Theme is required" })
    .default("light"),
  isActive: z.boolean().default(true),
});

function UpdateAgent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      theme: "light",
      isActive: true,
    },
  });

  const [loading, setLoading] = useState(false);
  const agent = location.state?.agent;

  useEffect(() => {
    if (!agent) {
      toast({
        title: "Invalid access! Please select an agent to edit.",
        variant: "destructive",
      });
      navigate("/agents");
    } else {
      setValue("name", agent.name);
      setValue("email", agent.email);
      setValue("phone", agent.phone);
      setValue("theme", agent.theme);
      setValue("isActive", agent.isActive);
    }
  }, [agent, navigate, setValue, toast]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await updateUser(id, data);
      if (res.status) {
        toast({
          title: "Agent updated successfully!",
          variant: "success",
        });
        navigate("/agents");
      } else {
        toast({
          title: res.message || "Update failed",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Update error:", err);
      toast({
        title: "Something went wrong!",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-10 flex justify-center items-center h-full">
      <Card className="w-full max-w-screen-sm shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Update Agent</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Enter name" {...register("name")} />
              {errors.name && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                placeholder="Enter phone number"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="theme">Theme</Label>
              <Select
                value={watch("theme")}
                onValueChange={(value) => setValue("theme", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
              {errors.theme && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.theme.message}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="isActive"
                checked={watch("isActive")}
                onCheckedChange={(val) => setValue("isActive", val)}
              />
              <Label htmlFor="isActive">Active</Label>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="destructive"
                className="w-full"
                onClick={() => navigate("/agents")}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={loading} className="w-full">
                Update Agent
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default UpdateAgent;

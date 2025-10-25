import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { updateOrg } from "@/api/org";

// Zod Schema
const schema = z.object({
  name: z.string().min(1, "Full Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Phone number is required"),
  companyName: z.string().min(1, "Company Name is required"),
});

function UpdateOrg() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const org = location.state?.org;
  const { id } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      companyName: "",
    },
  });
  useEffect(() => {
    if (!org) {
      toast({
        title: "Invalid access! Please select an organization to edit.",
        variant: "destructive",
      });
      navigate("/organization");
    } else {
      setValue("name", org.name);
      setValue("email", org.email);
      setValue("phone", org.phone);
      setValue("companyName", org.companyName);
    }
  }, [org, navigate, setValue, toast]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await updateOrg(data, id);
      if (res.status) {
        toast({
          title: "Organization updated successfully!",
          variant: "success",
        });
        navigate("/organization");
      } else {
        toast({
          title: res.message || "Update failed",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "An error occurred during update",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4 h-full flex justify-center items-center">
      <Card className="w-full max-w-2xl p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center">Update Organization</h2>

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
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              {...register("companyName")}
              placeholder="Enter company name"
            />
            {errors.companyName && (
              <p className="text-sm text-red-500 mt-1">
                {errors.companyName.message}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center gap-5">
            <Button
              type="button"
              className="w-full"
              variant="destructive"
              onClick={() => navigate("/organization")}
            >
              Cancel
            </Button>
            <Button isLoading={loading} className="w-full" type="submit">
              Update Organization
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default UpdateOrg;

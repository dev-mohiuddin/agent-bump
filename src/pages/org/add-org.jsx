import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { addOrg } from "@/api/org";


// Zod Schema
const schema = z.object({
  name: z.string().min(1, "Full Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Phone number is required"),
  companyName: z.string().min(1, "Company Name is required"),
});

function AddOrg() {
  const [showPassword, setShowPassword] = useState(false);
  const [photo, setphoto] = useState(null);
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
      companyName: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await addOrg(data);
      if (response.status) {
        toast({
          title: "Agent added successfully!",
          variant: "success",
        });
        navigate("/organization");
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


  return (
    <div className="container py-4 min-h-screen flex justify-center items-center">
      <Card className="w-full max-w-2xl p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center">Add New Organization</h2>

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
              type="tel"
              id="companyName"
              {...register("companyName")}
              placeholder="Enter Company Name"
            />
            {errors.companyName && (
              <p className="text-sm text-red-500 mt-1">
                {errors.companyName.message}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center gap-5">
            <Link className="w-full" to="/organization">
              <Button className="w-full" variant="destructive">
                Cancel
              </Button>
            </Link>
            <Button isLoading={loading} className="w-full" type="submit">
              Add Organization
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default AddOrg;

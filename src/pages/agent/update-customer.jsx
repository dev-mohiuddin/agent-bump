import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";

function UpdateCustomer() {
  const [image, setImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "Mohiuddin",
    email: "Mohiuddin@example.com",
    phone: "+880123456789",
    location: "Dhaka, Bangladesh",
    password: "password123",
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // handle update logic here
    console.log("Updated:", formData);
  };

  return (
    <div className="container py-4">
      <Card className="max-w-2xl mx-auto w-full p-6 space-y-6">
        <h2 className="text-xl font-semibold">Update Customer</h2>

        <div className="flex flex-col items-center space-y-2">
          <Avatar className="w-20 h-20">
            <AvatarImage src={image || "/default-avatar.png"} />
          </Avatar>
          <Input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <Label>Full Name</Label>
            <Input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Phone</Label>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Location</Label>
            <Textarea
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="absolute right-2 top-2"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center gap-5 ">
            <Link className="w-full" to="/customers">
              {" "}
              <Button className="w-full" variant="destructive">
                Cancel
              </Button>
            </Link>
            <Button className="w-full" type="submit">
              Update Customer
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default UpdateCustomer;

// app/pages/admin/Packages.jsx
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import CardSkeleton from "@/components/loading/card-skeleton";
import { createPayment } from "@/api/package";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, DollarSign } from "lucide-react";
import { getAllPackage } from "@/api/package";
import { useToast } from "@/hooks/use-toast";
import { useSelector } from "react-redux";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

const purchaseSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  packageId: z.string().min(1, "Package ID is required"),
});

function Subscription() {
  const [allPackage, setAllPackage] = useState([]);
  const [loading, setLoading] = useState(false)
  const [loadingId, setLoadingId] = useState(null);
  const { toast } = useToast();
  const { user } = useSelector((state) => state.authUser);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPack = async () => {
      setLoading(true);
      try {
        const res = await getAllPackage();
        if (res.status) {
          setAllPackage(res.data);
        } else {
          toast({ title: res.message });
        }
      } catch (error) {
        toast({ title: "Something went wrong!" });
      } finally {
        setLoading(false);
      }
    };
    fetchPack();
  }, []);

  const handleBuy = async (packageId) => {
    const payload = {
      userId: user?._id || "",
      packageId,
    };
    setLoadingId(packageId);
    const result = purchaseSchema.safeParse(payload);
    console.log(result);
    if (!result.success) {
      toast({ title: result.error.errors[0].message });
      return;
    }
    try {
      const res = await createPayment(result.data);
      if (res.status === "success") { 
        toast({ title: "Processing your purchase..." });
        const url = res?.data?.paymentId?.url;
        window.location.href = url;
        // navigate(`/${url}`);
      } else {
        toast({
          title: res?.message,
        });
      }
    } catch (error) {
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="bg-color4 dark:bg-inherit py-16 px-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-center mb-4">
        Choose Your Subscription Plan
      </h1>
      <p className="text-muted-foreground text-center mb-12 max-w-2xl">
        Unlock the power of AI to generate stunning, copyright-free blog posts
        with high-quality images — all in one click!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl w-full">
        { loading === true && Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
        {allPackage.map((pkg) => (
          <Card
            key={pkg._id}
            className="shadow-xl border-none rounded-3xl overflow-hidden hover:scale-[1.02] transition-all relative"
          >
            <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-white text-black font-bold">
                {pkg.type}
              </Badge>
            </div>

            <div
              className={cn(
                "px-8 py-10 bg-custom-green-gradient rounded-t-3xl "
              )}
            >
              <h2 className="text-3xl font-bold text-black tracking-tight">{pkg.name}</h2>
              <p className="text-2xl mt-2 text-black font-semibold">
                {pkg.price > 0 ? `$${pkg.price}` : "Free"}
              </p>
            </div>

            <CardContent className="bg-white dark:bg-zinc-900 p-8 space-y-6">
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-base">
                  <CheckCircle2 className="text-green-500 w-5 h-5" />
                  {pkg.credit} credits included
                </li>
                <li className="flex items-center gap-2 text-base">
                  <CheckCircle2 className="text-green-500 w-5 h-5" />
                  {pkg.description}
                </li>
              </ul>
              <Button
                isLoading={loadingId === pkg._id}
                onClick={() => handleBuy(pkg._id)}
                className="w-full mt-4 bg-custom-green-gradient text-black hover:opacity-90 flex-shrink-0"
              >
                Buy Now <DollarSign className="ml-2 w-5 h-5" />{pkg?.price}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Subscription;

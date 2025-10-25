import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const UnauthorizedPage = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-color4 dark:bg-black px-4">
      <Card>
        <CardContent className="pt-6 flex justify-center items-center flex-col gap-3">
          <ShieldAlert className="w-16 h-16 text-red-500 mb-4" />
          <h1 className="text-4xl font-bold mb-2">403 - Unauthorized</h1>
          <p className="text-lg max-w-md text-center mb-6">
            You don’t have permission to access this page. Please contact your
            administrator if you think this is a mistake.
          </p>

          <Button
            className="bg-color1 text-white transition"
            onClick={() => navigate(-1)} // history back
          >
            Go Back
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default UnauthorizedPage;

// src/pages/NotFound.jsx
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const handleGoBack = () => {
    // Go to previous page
    window.history.back();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted px-4 text-center">
      <h1 className="text-7xl font-bold text-[#193E2C]">404</h1>
      <p className="text-xl mt-4 text-muted-foreground">
        The page you are looking for does not exist.
      </p>

      <Button
        onClick={handleGoBack}
        className="mt-6 bg-[#193E2C] text-white hover:bg-[#155B42]"
        size="lg"
      >
        Go Back
      </Button>
    </div>
  );
};

export default NotFound;

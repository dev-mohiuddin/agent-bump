import React, { useState } from "react";
import { Upload } from "lucide-react";
import { singlefileUpload } from "@/api/file";
import { useToast } from "@/hooks/use-toast";

function PhotoUpload({ photo, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      setProgress(0);

      const result = await singlefileUpload(file, (event) => {
        let percentCompleted = Math.round((event.loaded * 100) / event.total);
        if (percentCompleted >= 100) {
          percentCompleted = 73; 
        }
        setProgress(percentCompleted);
      });

      setProgress(100);
      setUploading(false);

      if (result.status === "success") {
        onChange(result?.data?.fileUrl);
        toast({
          title: "Upload successful!",
          variant: "success",
        });
      } else {
        toast({
          title: result.message || "Upload failed",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="flex justify-center">
      <label className="relative cursor-pointer">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="w-24 h-24 flex items-center justify-center rounded-full bg-color4 dark:bg-color6 border relative overflow-hidden">
          {photo && !uploading ? (
            <img
              src={photo}
              alt="photo Preview"
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : uploading ? (
            <div className="w-full p-2 text-center">
              <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="text-xs font-medium mt-1">{progress}%</div>
            </div>
          ) : (
            <Upload className="h-6 w-6 text-stone-600 dark:text-stone-400" />
          )}
        </div>
      </label>
    </div>
  );
}

export default PhotoUpload;

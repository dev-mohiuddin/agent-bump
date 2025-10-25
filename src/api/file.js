import { API } from "@/lib/http";

export const singlefileUpload = async (file, onUploadProgress) => {
  try {
    const formData = new FormData();
    formData.append("localImage", file);

    const response = await API.post(`/api/file/upload/single`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress,
    });

    return response.data;
  } catch (error) {
    return error.response?.data || { status: false, message: "Upload failed" };
  }
};

export const multipleFileUpload = async (data) => {
  try {
    const response = await API.post(`/api/file/upload/multiple`, { data });
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

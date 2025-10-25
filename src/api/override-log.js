import { API } from "@/lib/http";

export const getAllOverrideLogs = async () => {
  try {
    const response = await API.get(`/api/manual_override`);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Something went wrong!",
    };
  }
};
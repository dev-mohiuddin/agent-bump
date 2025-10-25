// File: src/api/user.js
import { API } from "@/lib/http";

export const getAllAgent = async (data) => {
  try {
    const response = await API.get(`/api/user/agent?page=1&limit=400`, data);
    return response.data;
  } catch (error) {
    console.log(error);
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};

export const searchAgent = async (query, pagination ) => {
  try {
    const response = await API.get(`/api/user/agent/search?page=${pagination?.page}&limit=${pagination?.limit}&query=${query}`);
    return response.data;
  } catch (error) {
    console.log(error);
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};


// File: src/api/package.js
import { API } from "@/lib/http";

export const getAllPackage = async () => {
  try {
    const response = await API.get(`/api/package/all`);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Somthing went worng!",
    };
  }
};

export const createPackage = async (pack) => {
  try {
    const data = await API.post("/api/package/create", pack);
    return data.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Somthing went worng!",
    };
  }
};

export const createPayment = async (pack) => {
  try {
    const data = await API.post("/api/payment/create", pack);
    return data.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Somthing went worng!",
    };
  }
};

export const updatePackage = async (id, pack) => {
  try {
    const data = await API.put(`/api/package/update/${id}`, pack);
    return data.data
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Somthing went worng!",
    };
  }
};

export const deletePackage = async (id) => {
  try {
    const data = await API.delete(`/api/package/delete/${id}`);
    return data.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Somthing went worng!",
    };
  }
};

// File: src/api/user.js
import { API, baseUrl } from "@/lib/http";

export const loginApi = async (loginData) => {
  try {
    const response = await API.post(`/api/user/login`, loginData);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return (
        error.response?.data || {
          status: false,
          message: "Something went wrong!",
        }
      );
    }
    return {
      status: false,
      message:
        error.message || "Login failed due to a network or server error.",
    };
  }
};

export const registerUser = async (data) => {
  try {
    const res = await API.post(`/api/user/sign-up`, data);
    return res.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message:
        error.message ||
        "Registration failed due to a network or server error.",
    };
  }
};

export const getAllUser = async () => {
  try {
    const data = await API.get(`/api/user?page=1&limit=400`);
    return data.data;
  } catch (error) {
    return error.response.data;
  }
};

export const addUser = async (userData) => {
  try {
    const data = await API.post(`/api/user`, userData);
    return data.data;
  } catch (error) {
    return error.response.data;
  }
};

export const otpVerify = async (otp) => {
  try {
    const data = await API.post("/api/user/verify", { code: otp });
    return data.data;
  } catch (error) {
    return error.response.data;
  }
};

export const resendCode = async (email) => {
  try {
    const data = await API.post("/api/user/resend-code", { email: email });
    return data.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: false,
        message: "Something went wrong!",
      }
    );
  }
};

export const forgetPassword = async (email) => {
  try {
    const data = await API.post("/api/user/forget-password", email);
    return data.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: false,
        message: "Something went wrong!",
      }
    );
  }
};

export const resetPasswordValidation = async (info) => {
  try {
    const data = await API.post("/api/user/reset-password", info);
    return data.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: false,
        message: "Something went wrong!",
      }
    );
  }
};

export const updateUserStatus = async (id, userData) => {
  try {
    const data = await API.patch(`/api/user/${id}/status`, userData);

    return data.data;
  } catch (error) {
    return error.response.data;
  }
};

export const updateUserCredit = async (id, userData) => {
  try {
    const data = await API.patch(`/api/user/${id}/credit`, userData);

    return data.data;
  } catch (error) {
    return error.response.data;
  }
};

export const updateUser = async (updateData, id) => {
  try {
    const response = await API.put(`/api/user/${id}`, updateData);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Somthing went wrong!.",
    };
  }
};

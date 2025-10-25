// File: src/api/user.js
import { API, baseUrl } from "@/lib/http";

export const addOrg = async (addOrgData) => {
  try {
    const response = await API.post(`/api/organization`, addOrgData);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message:
   error.message || "Somthing went wrong!.",
    };
  }
};

export const updateOrg = async (updateData, id) => {
  try {
    const response = await API.put(`/api/organization/${id}`, updateData);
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


export const getAllOrg = async () => {
  try {
    const response = await API.get(`/api/organization?page=1&limit=400`);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const getAllOrgAdmin = async () => {
  try {
    const response = await API.get(`/api/user/org-admin?page=1&limit=400`);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const deleteOrg = async (id) => {
  try {
    const data = await API.delete(`/api/organization/${id}`);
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

export const deleteUser = async (id) => {
  try {
    const data = await API.delete(`/api/user/${id}`);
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

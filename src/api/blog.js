// File: src/api/user.js
import { API } from "@/lib/http";



export const getAllBlogByUserId = async (id, pagination) => {
  try {
    const response = await API.get(`/api/blog/history/all/${id}?page=${pagination?.page}&limit=${pagination?.limit}`);

    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};

export const getAllBlogHistory = async (pagination) => {
  try {
    const response = await API.get(`/api/blog/history/all?page=${pagination?.page}&limit=${pagination?.limit}`);

    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};

export const getSingleBlogById = async (id) => {
  try {
    const response = await API.get(`/api/blog/history/single/${id}`);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};


export const updateBlogContent = async (id, data) => {
  try {
    const response = await API.patch(`/api/blog/history/${id}`, {data});
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};


export const updateCurrentBlogContent = async (data) => {
  try {
    const response = await API.patch(`/api/blog/history/last-blog`, {data});
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      status: false,
      message: error.message || "Network or server error.",
    };
  }
};



export const deleteBloById = async (id) => {
  try {
    const data = await API.delete(`/api/blog/history/${id}`);

    return data.data;
  } catch (error) {
    return error.response.data;
  }
};
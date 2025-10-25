import { API } from "@/lib/http";

export const getAllNotification = async () => {
  try {
    const data = await API.get(`/api/notification?page=1&limit=20`);
    return data.data;
  } catch (error) {
    return error.response.data;
  }
};




export const seenMessage = async (id) => {
  try {
    const data = await API.patch(`api/notification/${id}`);
    return data;
  } catch (error) {
    return error.response.data;
  }
};

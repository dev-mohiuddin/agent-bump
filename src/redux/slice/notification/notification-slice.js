import { getAllNotification } from "@/api/notification";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  seen: true,
  isLoading: false,
  allNotification: [],
};

export const fetchAllNotifications = createAsyncThunk("notifications/fetchAll", async () => {
  // console.log("Fetching all notifications...");
  const response = await getAllNotification();
  return response;
});

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
 reducers: {
    setNewMessage: (state, action) => {
      state.seen = false;
      state.allNotification = [action.payload, ...state.allNotification];
    },
    setSeen: (state, action) => {
      state.seen = action.payload;
    },
    messageSeen: (state, action) => {
      const { _id } = action.payload;
      const notification = state.allNotification.find((item) => item._id === _id);
      if (notification) {
        notification.seen = true;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllNotifications.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        const notifications = action.payload.data;
        state.allNotification = notifications;
        if(notifications?.length > 0){
          for (const data of notifications) {
            if (data.seen === false) {
              state.seen = false;
              break; // stop the loop as soon as one unseen notification is found
            }
          }
        }

      })
      .addCase(fetchAllNotifications.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export const { setNewMessage, setSeen, messageSeen } = notificationSlice.actions;

export default notificationSlice.reducer;

import { getAllUser } from "@/api/user";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  isLoading: false,
  allUser: [],
};

export const fetchAllUsers = createAsyncThunk("users/fetchAll", async () => {
  const response = await getAllUser();
  console.log(response)
  return response;
});

const allUsersSlice = createSlice({
  name: "allUsers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.allUser = action.payload.data;
      })
      .addCase(fetchAllUsers.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default allUsersSlice.reducer;

import { loginApi, registerUser as registerAgent } from "@/api/user";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const userFromStorage = localStorage.getItem("user");

const initialState = {
  isAuthenticated: false,
  isLoading: false,
  user: null,
};

export const signInUser = createAsyncThunk("/auth/sign-in", async (data) => {
  const res = await loginApi(data);
  return res;
});

export const registerUser = createAsyncThunk("/auth/sign-up", async (data) => {
  console.log('[registerUser thunk] Entered with data:', data);
  // const res = await registerAgent(data);
  // return res;
});

const authUser = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    blogCredit: (state) => {
      if (state.user && state.user.credit > 0) {
        state.user.credit = state.user.credit - 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signInUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(signInUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.isAuthenticated = action.payload.status;
        if (action.payload.status) {
          localStorage.setItem("token", action.payload.token);
          localStorage.setItem("user", JSON.stringify(action.payload.user));
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      })
      .addCase(signInUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated =
          action.payload && typeof action.payload.status === 'boolean'
            ? action.payload.status
            : false;
      });
  },
});

export const { setUser, blogCredit } = authUser.actions;
export default authUser.reducer;

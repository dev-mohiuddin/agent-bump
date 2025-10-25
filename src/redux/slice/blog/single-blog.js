import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  singleBlog: null,
};

const singleBlogSlice = createSlice({
  name: "singleBlog",
  initialState,
  reducers: {
    setSingleBlog: (state, action) => {
      // console.log("Dispatched setSingleBlog action:", action);
      state.singleBlog = action.payload;
    },
    setHtmlContent: (state, action) => {
      if (state.singleBlog) {
        state.singleBlog = { ...state.singleBlog, htmlContent: action.payload, hasHtmlContent: true };
      }
    },
    clearSingleBlog: (state) => {
      state.singleBlog = null;
    },
  },
});

export const { setSingleBlog, clearSingleBlog, setHtmlContent } = singleBlogSlice.actions;
export default singleBlogSlice.reducer;

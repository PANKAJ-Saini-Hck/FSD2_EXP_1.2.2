import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [
    { id: 1, title: "React Basics", category: "React" },
    { id: 2, title: "Redux Toolkit", category: "Redux" },
    { id: 3, title: "React Hooks", category: "React" },
    { id: 4, title: "Selectors", category: "Redux" },
    { id: 5, title: "Memoization", category: "Performance" }
  ],
  filter: "All"
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { setFilter } = postsSlice.actions;

export default postsSlice.reducer;
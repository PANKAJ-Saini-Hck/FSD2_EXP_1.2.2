import { createSelector } from "reselect";

const selectPosts = (state) => state.posts.posts;
const selectFilter = (state) => state.posts.filter;

export const selectFilteredPosts = createSelector(
  [selectPosts, selectFilter],
  (posts, filter) => {
    console.log("Filtering posts...");

    if (filter === "All") {
      return posts;
    }

    return posts.filter(
      (post) => post.category === filter
    );
  }
);
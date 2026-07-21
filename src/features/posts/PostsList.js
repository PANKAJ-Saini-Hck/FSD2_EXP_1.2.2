import { memo } from "react";
import { useSelector } from "react-redux";
import { selectFilteredPosts } from "./selectors";

const PostsList = memo(() => {

  const posts = useSelector(selectFilteredPosts);

  return (

    <div>

      <h2>  Posts</h2>

      <ul>

        {posts.map((post)=>(

          <li key={post.id}>
            <strong>{post.title}</strong>
            <br/>
            Category : {post.category}
          </li>

        ))}

      </ul>

    </div>

  );
});

export default PostsList;
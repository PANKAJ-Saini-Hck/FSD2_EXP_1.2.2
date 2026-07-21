import { useDispatch } from "react-redux";
import { setFilter } from "../features/posts/postsSlice";

function Filter() {

  const dispatch = useDispatch();

  return (
    <div>

      <h2>  Select Category</h2>

      <select
        onChange={(e)=>dispatch(setFilter(e.target.value))}
      >
        <option>All</option>
        <option>React</option>
        <option>Redux</option>
        <option>Performance</option>
      </select>

    </div>
  );
}

export default Filter;
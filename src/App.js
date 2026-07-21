import "./App.css";
import Filter from "./components/Filter";
import PostsList from "./features/posts/PostsList";

function App() {
  return (
    <div className="app">

      <div className="container">

        <h1>  Memoized Selectors Example</h1>

        <Filter />

        <PostsList />

      </div>

    </div>
  );
}

export default App;
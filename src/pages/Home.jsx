import { Link } from "react-router-dom";
import { posts } from "../data/posts";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Home() {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>Blog Posts</h1>

      {isAuthenticated && (
        <button onClick={logout}>Log Out</button>
      )}

      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/blog/${post.slug}`}>
            <h2>{post.title}</h2>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
import { Link } from "react-router-dom";
import { posts } from "../data/posts";

function Home() {
  return (
  <div>
    <h1>Blog Posts</h1>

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
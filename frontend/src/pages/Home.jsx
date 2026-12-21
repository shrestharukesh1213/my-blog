import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Post from "../components/Post";
import { getArticles } from "../api/article";
import { getErrorMessage } from "../functions/error_message";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getArticles()
      .then((result) => {
        if (active) setPosts(Array.isArray(result) ? result : []);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page-container home-page">
      <section
        className="writing-section"
        id="writing"
        aria-labelledby="writing-title"
      >
        <div className="section-heading">
          <h1 className="section-title" id="writing-title">
            Latest writing
          </h1>
          {!loading && !error && (
            <p className="section-count">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </p>
          )}
        </div>
        {loading ? (
          <div className="state-panel" role="status">
            Loading posts…
          </div>
        ) : error ? (
          <div className="state-panel state-error" role="alert">
            <strong>Posts didn’t load.</strong>
            {error}{" "}
            <button
              className="text-button"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        ) : posts.length ? (
          <div className="post-list">
            {posts.map((post) => (
              <Post key={post.id} {...post} />
            ))}
          </div>
        ) : (
          <div className="state-panel">
            <strong>No posts yet.</strong>
            <div className="state-link-row">
              <Link className="inline-link" to="/create-post">
                Write the first post
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;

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
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="hero-kicker">Rukesh Shrestha · Personal blog</p>
          <h1 className="hero-title" id="home-title">
            A place for ideas to find their shape.
          </h1>
          <p className="hero-intro">
            Thoughts on the things I'm learning, noticing, and can't stop
            thinking about.
          </p>
          <a className="button button-light" href="#writing">
            Read the latest <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="note-shadow" />
          <div className="note-paper">
            <p className="note-date">FIELD NOTES / TODAY</p>
            <h2 className="note-title">
              Keep asking
              <br />
              better questions.
            </h2>
            <div className="note-rule" />
            <p className="note-copy">
              Thoughts gathered along the way, shared as they take shape.
            </p>
            <div className="note-scribble" />
          </div>
        </div>
      </section>

      <section
        className="writing-section"
        id="writing"
        aria-labelledby="writing-title"
      >
        <div className="section-heading">
          <h2 className="section-title" id="writing-title">
            Latest writing
          </h2>
          {!loading && !error && (
            <p className="section-count">
              {posts.length} {posts.length === 1 ? "post" : "posts"}
            </p>
          )}
        </div>
        {loading ? (
          <div className="state-panel" role="status">
            Gathering the latest posts…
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
            <strong>The page is still open.</strong>
            There aren’t any posts here yet. Start with a thought you want to
            keep.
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

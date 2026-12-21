import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { addArticle } from "../api/article";
import { getCurrentUser } from "../api/auth";
import { getErrorMessage } from "../functions/error_message";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // undefined = still checking, null = not signed in
  const [currentUser, setCurrentUser] = useState(undefined);
  // const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((user) => {
        if (active) setCurrentUser(user);
      })
      .catch(() => {
        if (active) setCurrentUser(null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (currentUser === undefined) {
    return (
      <main className="page-container compose-page">
        <section className="compose-wrap">
          <div className="state-panel" role="status">
            Checking your sign-in…
          </div>
        </section>
      </main>
    );
  }

  if (currentUser == null) {
    return (
      <main className="page-container compose-page">
        <section className="compose-wrap">
          <div className="state-panel">
            <strong>Sign in before you write.</strong>
            <div className="state-link-row">
              <Link className="button" to="/login">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    const article = {
      title: title.trim(),
      content: content.trim(),
      postDate: new Date().toISOString(),
      postedBy: currentUser?.email || "Anonymous",
    };

    try {
      const created = await addArticle(article);

      console.log("Created article:", created);

      if (created) {
        setMessage("Article Added!");
      }
    } catch (error) {
      console.error("Create article error:", error);
      setMessage(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container compose-page">
      <section className="compose-wrap" aria-labelledby="compose-title">
        <div className="compose-topline">
          <Link className="back-link" to="/">
            ← Back to writing
          </Link>
        </div>
        <h1 className="compose-heading" id="compose-title">
          New post
        </h1>
        <div className="compose-card">
          <form onSubmit={handleSubmit}>
            <div className="form-stack">
              <label className="form-field" htmlFor="title">
                Title
                <input
                  className="form-control"
                  type="text"
                  id="title"
                  name="title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={255}
                  required
                />
              </label>
              <label className="form-field" htmlFor="content">
                Your post
                <textarea
                  className="form-control"
                  id="content"
                  name="content"
                  rows={12}
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  required
                />
              </label>
            </div>
            <div className="compose-actions">
              <button
                className="button"
                type="submit"
                disabled={submitting || !title.trim() || !content.trim()}
              >
                {submitting ? "Publishing…" : "Publish post"}
              </button>
              <Link className="button-secondary" to="/">
                Cancel
              </Link>
            </div>
            {message && (
              <p className="form-message form-message-error" role="alert">
                {message}
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

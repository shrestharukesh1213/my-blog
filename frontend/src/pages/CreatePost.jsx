import { useState } from "react";
import { Link } from "react-router-dom";
import { addArticle } from "../api/article";
import { getErrorMessage } from "../functions/error_message";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // const navigate = useNavigate();

  if (sessionStorage == null) {
    return (
      <main className="page-container compose-page">
        <section className="compose-wrap">
          <div className="state-panel">
            <strong>Sign in before you write.</strong>
            Your account keeps your posts connected to you.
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
      postedBy: localStorage.getItem("userEmail") || "Anonymous",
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
          <span>NEW ENTRY</span>
        </div>
        <h1 className="compose-heading" id="compose-title">
          Put it into words.
        </h1>
        <p className="compose-intro">
          A good post starts with a thought worth following.
        </p>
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
                  placeholder="Give this thought a name"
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
                  placeholder="Start wherever the idea begins…"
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

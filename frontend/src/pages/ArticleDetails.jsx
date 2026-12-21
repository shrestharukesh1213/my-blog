import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteArticle, getArticles, updateArticle } from "../api/article";
import { getCurrentUser } from "../api/auth";
import { getErrorMessage } from "../functions/error_message";

function formatDate(value) {
  if (!value) return "Date not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(date);
}

export default function ArticleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loadedArticleId, setLoadedArticleId] = useState(null);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState(null);

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((user) => {
        if (active) setCurrentUserEmail(user?.email ?? null);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    getArticles(id)
      .then((result) => {
        if (!active) return;

        const item = Array.isArray(result)
          ? (result.find((a) => String(a.id) === String(id)) ?? result[0])
          : result;

        if (!item) {
          setError("Article not found");
        } else {
          setArticle(item);
          setTitle(item.title || "");
          setContent(item.content || "");
          setError("");
        }
        setLoadedArticleId(id);
      })
      .catch((requestError) => {
        if (!active) return;
        setError(getErrorMessage(requestError));
        setLoadedArticleId(id);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const loading = loadedArticleId !== id;
  const currentArticle = loading ? null : article;
  const currentError = loading ? "" : error;

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await updateArticle(id, title.trim(), content.trim());
      window.location.href = `/article/${id}`;
      setEditing(false);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;
    setDeleting(true);
    setError("");

    try {
      await deleteArticle(id);
      navigate("/");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setDeleting(false);
    }
  };

  if (loading)
    return (
      <main className="page-container article-page">
        <div className="state-panel" role="status">
          Loading post…
        </div>
      </main>
    );
  if (currentError && !currentArticle)
    return (
      <main className="page-container article-page">
        <div className="state-panel state-error" role="alert">
          <strong>Post unavailable.</strong>
          {currentError}
          <div className="state-link-row">
            <Link className="inline-link" to="/">
              Return to the writing list
            </Link>
          </div>
        </div>
      </main>
    );
  if (!currentArticle)
    return (
      <main className="page-container article-page">
        <div className="state-panel">
          <strong>Post not found.</strong>This page may have moved or been
          removed.
          <div className="state-link-row">
            <Link className="inline-link" to="/">
              Return to the writing list
            </Link>
          </div>
        </div>
      </main>
    );

  return (
    <main className="page-container article-page">
      <Link className="back-link" to="/">
        ← All writing
      </Link>
      <article className="article-paper">
        {currentError && (
          <p className="form-message form-message-error" role="alert">
            {currentError}
          </p>
        )}
        {editing ? (
          <form onSubmit={save}>
            <div className="form-stack">
              <label className="form-field" htmlFor="edit-title">
                Title
                <input
                  className="form-control"
                  id="edit-title"
                  value={title}
                  maxLength={255}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                />
              </label>
              <label className="form-field" htmlFor="edit-content">
                Post
                <textarea
                  className="form-control"
                  id="edit-content"
                  rows={13}
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  required
                />
              </label>
            </div>
            <div className="article-actions">
              <button
                className="button"
                disabled={saving || !title.trim() || !content.trim()}
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
              <button
                className="button-secondary"
                type="button"
                onClick={() => {
                  setTitle(currentArticle.title);
                  setContent(currentArticle.postContent);
                  setEditing(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1 className="article-title">{currentArticle.title}</h1>
            <div className="article-meta">
              <span>By {currentArticle.postedBy}</span>
              <time dateTime={currentArticle.postDate}>
                {formatDate(currentArticle.postDate)}
              </time>
            </div>
            <hr className="article-divider" />
            <div className="article-content">{currentArticle.content}</div>
            {currentUserEmail && (
              <div className="article-actions">
                <button
                  className="button-secondary"
                  onClick={() => setEditing(true)}
                >
                  Edit post
                </button>
                <button
                  className="button-danger"
                  onClick={remove}
                  disabled={deleting}
                >
                  {deleting ? "Deleting…" : "Delete post"}
                </button>
              </div>
            )}
          </>
        )}
      </article>
    </main>
  );
}

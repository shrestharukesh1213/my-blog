import { Link } from "react-router-dom";

function formatDate(value) {
  if (!value) return "Date not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(date);
}

function Post({ id, title, content, postDate, postedBy }) {
  return (
    <Link className="post-row" to={`/article/${id}`}>
      <div className="post-main">
        <div className="post-meta">
          <span>{formatDate(postDate)}</span>
          <span className="post-meta-author">
            By {postedBy || "Unknown author"}
          </span>
        </div>
        <h3 className="post-title">{title}</h3>
        <p className="post-excerpt">{content}</p>
      </div>
    </Link>
  );
}

export default Post;

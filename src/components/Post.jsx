function Post({ title, content, date, name }) {
  return (
    <a
      href="#"
      className="block max-w-l p-4 mb-2 bg-ctp-base border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100  dark:border-gray-700 dark:hover:bg-gray-700"
    >
      <div className="flex justify-between">
        <h5 className="text-2xl font-bold font-mono text-ctp-lavender-700">
          {title}
        </h5>
        <p className="font-mono text-gray-400">
          <span className="font-mono font-bold text-ctp-blue-700">
            Author:{" "}
          </span>
          {name}
        </p>
      </div>
      <p className="font-mono text-gray-400">{content}</p>
      <p className="font-mono text-gray-500">{date}</p>
    </a>
  );
}

export default Post;

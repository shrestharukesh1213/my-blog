import { useState } from "react";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      title: title,
      post_content: content,
      post_date: new Date().toISOString().split("T")[0],
      posted_by: "Rukesh Shrestha",
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/v1/post-article",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const result = await response.json();
      setMessage("Posted sucessfully!");
      console.log(result);
    } catch (error) {
      setMessage("Error Posting!");
      console.log(error);
    }
  };

  return (
    <>
      <div className="text-ctp-blue-50 text-2xl underline p-8">Create Post</div>
      <div className="h-screen flex-row justify-start pl-8 pr-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="title"
              className="block text-ctp-blue-50 text-sm font-bold mb-2"
            >
              Title:
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-ctp-blue-50 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="content"
              className="block text-ctp-blue-50 text-sm font-bold mb-2"
            >
              Content:
            </label>
            <textarea
              id="content"
              name="content"
              rows="4"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-ctp-blue-50 leading-tight focus:outline-none focus:shadow-outline"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Submit Post
          </button>
        </form>
        {message && <p>{message}</p>}
      </div>
    </>
  );
}

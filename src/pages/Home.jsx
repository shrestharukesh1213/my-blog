import Post from "../components/Post";
import book from "../assets/book.svg";
import { useEffect, useState } from "react";

function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.info("Start fetch");
        const response = await fetch("http://localhost:8080/api/v1/articles");

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        let postData = await response.json();
        setData(postData);
        setError(null);
      } catch (error) {
        setError(error.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="flex justify-center content-center pt-8 pb-8">
        <img
          src={book}
          alt="book"
          className="w-50 h-50 content-center justify-center"
        />
      </div>
      <div className="grid justify-center content-center text-center mx-4 font-mono text-3xl text-ctp-sapphire-900">
        <p>Hello, I am Rukesh Shrestha</p>
        <p>This is where I post about stuff I'm interested in.</p>
      </div>
      <div
        className="text-3xl underline font-mono font-bold text-ctp-sapphire-900 p-4 pt-12"
        id="title"
      >
        Posts
      </div>
      {loading || error ? (
        <div className="flex justify-center items-center h-[60vh]">
          {loading && (
            <div className="text-3xl font-bold font-mono text-ctp-lavender-700">
              Loading posts...
            </div>
          )}
          {error && (
            <div className="text-red-700 font-bold font-mono text-3xl">
              {error}
            </div>
          )}
        </div>
      ) : (
        <div className="content grid grid-rows-10 pl-4" id="PostList">
          {data &&
            data.map((post, idx) => (
              <Post
                key={idx}
                title={post.title}
                content={post.post_content}
                date={post.post_date}
                name={post.posted_by}
              />
            ))}
        </div>
      )}
    </>
  );
}

export default Home;

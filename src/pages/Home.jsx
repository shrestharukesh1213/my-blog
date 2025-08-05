import Post from "../components/Post";
import book from "../assets/book.svg";

function Home() {
  return (
    <>
      <div className="flex justify-center content-center pt-8 pb-8">
        <img
          src={book}
          alt="book"
          className="w-50 h-50 content-center justify-center"
        />
      </div>
      <div className="grid justify-center content-center text-center mx-4 font-mono text-3xl text-(--color-primary-1-200)">
        <p>Hello, I am Rukesh Shrestha</p>
        <p>This is where I post about stuff I'm interested in.</p>
      </div>
      <div
        className="text-3xl underline font-mono font-bold text-(--color-primary-1-200) p-4 pt-12"
        id="title"
      >
        Posts
      </div>
      <div className="content grid grid-rows-10 pl-4" id="PostList">
        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
        <Post></Post>
      </div>
    </>
  );
}

export default Home;

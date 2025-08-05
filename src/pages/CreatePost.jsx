function CreatePost() {
  return (
    <>
      <div className="text-ctp-blue-50 text-2xl underline p-8">Create Post</div>
      <div className="h-screen flex-row justify-start pl-8 pr-8">
        <form>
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
      </div>
    </>
  );
}

export default CreatePost;

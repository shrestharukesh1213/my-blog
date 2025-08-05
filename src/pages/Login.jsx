import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSumbit = async (e) => {
    e.preventDefault();

    const data = {
      username: username,
      password: password,
    };

    try {
      const response = await fetch("http://localhost:8080/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const message = await response.text();

      if (!response.ok) {
        throw new Error(message);
      }

      const result = await response;
      console.log(result);
      setMessage("Login successful!");
    } catch (error) {
      setMessage(`${error}`);
    }
  };

  return (
    <>
      <div className="h-screen flex content-center justify-center">
        <form onSubmit={handleSumbit}>
          <div className="min-w-75 max-w-100 max-h-100 p-6 mt-6 mb-2 bg-white dark:bg-gray-800 border-2 border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
            <p className="mb-6 text-2xl font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)">
              Login into your Account
            </p>
            <label
              htmlFor="username"
              className="mb-2 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)"
            >
              Username:
            </label>
            <input
              type="text"
              name="username"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="min-w-75 max-w-100 border-3 p-1 rounded-md border-gray-700 font-mono text-gray-900 dark:text-(--color-primary-1-200)"
            />
            <label
              htmlFor="password"
              className="mb-2 text-16 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)"
            >
              Password:
            </label>
            <input
              type="password"
              name=""
              id="pass"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="min-w-75 max-w-100 border-3 p-1 rounded-md border-gray-700 font-mono text-gray-900 dark:text-(--color-primary-1-200)"
            />
            <br />
            <p className="mt-4 text-16 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)">
              No Account?
            </p>
            <Link
              to="/register"
              className="text-16 font-bold font-mono text-(--color-primary-1-200) hover:text-(--color-primary-1-400)"
            >
              Register
            </Link>
            <br />
            <div className="flex mt-8 content-center justify-center">
              <button
                type="submit"
                className="text-white font-mono focus:ring-4 font-bold rounded-lg text-md px-5 py-2 me-2 mb-2 bg-(--color-primary-1-600) hover:bg-(--color-primary-1-700) focus:outline-none focus:ring-blue-100"
              >
                Login
              </button>
            </div>
            {message && (
              <p className="mb-2 text-16 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)">
                {message}
              </p>
            )}
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;

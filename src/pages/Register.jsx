import { Link } from "react-router-dom";

function Register() {
  return (
    <>
      <form action="" method="post">
        <div className="h-screen flex content-center justify-center">
          <div className="min-w-75 max-w-100 max-h-100 p-6 mt-6 mb-2 bg-white dark:bg-gray-800 border-2 border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
            <p className="mb-6 text-2xl font-bold font-mono text-center text-gray-900 dark:text-(--color-primary-1-200)">
              Register a new Account
            </p>
            <p className="mb-2 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)">
              Email:
            </p>
            <input
              type="email"
              name=""
              id="email"
              className="min-w-75 max-w-100 border-3 p-1 rounded-md border-gray-700 font-mono text-gray-900 dark:text-(--color-primary-1-200)"
            />
            <p className="mb-2 text-16 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)">
              Password:
            </p>
            <input
              type="password"
              name=""
              id="pass"
              className="min-w-75 max-w-100 border-3 p-1 rounded-md border-gray-700 font-mono text-gray-900 dark:text-(--color-primary-1-200)"
            />
            <br />
            <p className="mt-4 text-16 font-bold font-mono text-gray-900 dark:text-(--color-primary-1-200)">
              Already have an Account?
            </p>
            <Link
              to="/login"
              className="text-16 font-bold font-mono text-(--color-primary-1-200) hover:text-(--color-primary-1-400)"
            >
              Login
            </Link>
            <br />
            <div className="flex mt-8 content-center justify-center">
              <button
                type="submit"
                class="text-white font-mono focus:ring-4 font-bold rounded-lg text-md px-5 py-2 me-2 mb-2 bg-(--color-primary-1-600) hover:bg-(--color-primary-1-700) focus:outline-none focus:ring-blue-100"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default Register;

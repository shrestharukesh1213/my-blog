import { useState } from "react";
import { login } from "../api/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      await login(email, password);

      window.location.href = "/";
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-form-wrap">
          <h2 className="form-heading" id="login-title">
            Sign in
          </h2>
          <form className="form-stack" onSubmit={handleSubmit}>
            <label className="form-field" htmlFor="email">
              E-mail
              <input
                className="form-control"
                type="text"
                name="email"
                id="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>
            <label className="form-field" htmlFor="password">
              Password
              <input
                className="form-control"
                type="password"
                name="password"
                id="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <button className="button" type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
          {message && (
            <p className="form-message form-message-error" role="alert">
              {message}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Login;

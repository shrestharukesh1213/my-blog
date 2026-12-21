import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../api/auth";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");
    try {
      await register(email, password);
      setMessage("Your account is ready. Sign in to continue.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <aside className="auth-aside">
          <span className="auth-aside-mark" aria-hidden="true">R</span>
          <div>
            <h1>Make room for your next idea.</h1>
            <p>Create an account to share the stories you want to keep.</p>
          </div>
          <span className="auth-aside-footer">RUKESH SHRESTHA / BLOG</span>
        </aside>
        <div className="auth-form-wrap">
          <h2 className="form-heading" id="register-title">Create an account</h2>
          <p className="form-subheading">Choose a email and password to get started.</p>
          <form className="form-stack" onSubmit={handleSubmit}>
            <label className="form-field" htmlFor="email">
              email
              <input className="form-control" type="text" name="email" id="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label className="form-field" htmlFor="password">
              Password
              <input className="form-control" type="password" name="password" id="password" autoComplete="new-password" minLength={8} maxLength={72} value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>
            <button className="button" type="submit" disabled={submitting}>{submitting ? "Creating account…" : "Create account"}</button>
            <p>{message}</p>
          </form>
          <p className="form-footer">Already have an account? <Link className="inline-link" to="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}

export default Register;

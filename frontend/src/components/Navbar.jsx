import { BrowserRouter, Route, Routes, Link, NavLink } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CreatePost from "../pages/CreatePost";
import ArticleDetails from "../pages/ArticleDetails";
import { logout } from "../api/auth";

function Navbar() {
  const handleLogout = async () => {
    try {
      await logout();
      window.location.assign("/");
    } catch {
      window.alert(
        "Could not sign out. Check that the backend is available and try again.",
      );
    }
  };

  return (
    <BrowserRouter>
      <header className="site-header">
        <nav className="nav-inner" aria-label="Main navigation">
          <Link className="brand" to="/" aria-label="Rukesh's notebook home">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span className="brand-copy">
              <span className="brand-name">Rukesh Shrestha</span>
              <span className="brand-caption">Thoughts</span>
            </span>
          </Link>
          <div className="nav-links">
            <NavLink className="nav-link" to="/">
              Writing
            </NavLink>
            {sessionStorage.accessToken != null ? (
              <>
                <button className="nav-logout" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <NavLink className="nav-link" to="/login">
                Sign in
              </NavLink>
            )}
            <Link className="nav-action" to="/create-post">
              Write a post
            </Link>
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/article/:id" element={<ArticleDetails />} />
      </Routes>
      <footer className="site-footer">
        <span>Rukesh Shrestha · Personal writing</span>
        <span>Made for curious minds</span>
      </footer>
    </BrowserRouter>
  );
}

export default Navbar;

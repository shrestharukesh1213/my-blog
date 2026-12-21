import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Link, NavLink } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import CreatePost from "../pages/CreatePost";
import ArticleDetails from "../pages/ArticleDetails";
import { getCurrentUser, logout } from "../api/auth";

function Navbar() {
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((user) => {
        if (active) setUserEmail(user?.email ?? null);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setUserEmail(null);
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
          <Link className="brand" to="/" aria-label="Home">
            Rukesh Shrestha
          </Link>
          <div className="nav-links">
            <NavLink className="nav-link" to="/">
              Writing
            </NavLink>
            {userEmail != null ? (
              <>
                <button className="nav-logout" onClick={handleLogout}>
                  Log out
                </button>
                <Link className="nav-action" to="/create-post">
                  Write a post
                </Link>
              </>
            ) : (
              <NavLink className="nav-link" to="/login">
                Sign in
              </NavLink>
            )}
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/article/:id" element={<ArticleDetails />} />
      </Routes>
      <footer className="site-footer">
        <span>Rukesh Shrestha</span>
      </footer>
    </BrowserRouter>
  );
}

export default Navbar;

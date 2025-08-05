import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CreatePost from "../pages/CreatePost";

function Navbar() {
  return (
    <BrowserRouter>
      <nav
        className="bg-ctp-base shadow-lg/30 font-mono font-bold text-3xl text-center text-ctp-lavender-900 justify-between text h-16 flex p-4"
        id="Routes"
      >
        <div id="leftRoutes">
          <Link to="/">Home </Link>
          {/* <Link to="/about">About </Link>*/}
          {/* <Link to="/post">Post </Link> */}
        </div>
        <div id="rightRoutes">
          <Link to="/create-post">New Post | </Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/create-post" element={<CreatePost />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Navbar;

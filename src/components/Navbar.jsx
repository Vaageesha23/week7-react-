import React from "react";
import { Link } from "react-router-dom";

function Navbar({ isLoggedIn }) {

  return (
    <div className="navbar">

      <h2>React SPA</h2>

      <div className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>

        {!isLoggedIn && <Link to="/login">Login</Link>}

      </div>

    </div>
  );
}

export default React.memo(Navbar);
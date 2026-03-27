import React from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {

  const navigate = useNavigate();

  const handleLogin = () => {

    setIsLoggedIn(true);

    navigate("/contact");
  };

  return (
    <div className="card">

      <h2>Login</h2>

      <button className="btn" onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;
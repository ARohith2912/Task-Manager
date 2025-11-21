import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./index.css";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">TaskManager</div>
      <nav>
        {!user && <NavLink to="/" end>Login</NavLink>}
        {!user && <NavLink to="/register">Register</NavLink>}
        {user && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user && <NavLink to="/create-task">Create Task</NavLink>}
        {user && <button onClick={handleLogout} className="logout-btn">Logout</button>}
      </nav>
    </header>
  );
};

export default Header;

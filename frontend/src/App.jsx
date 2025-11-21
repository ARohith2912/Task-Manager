import React from "react";
import { Routes, Route } from "react-router-dom";

/* Components */
import Header from "./layout/Header";
import Footer from "./layout/Footer";

/* Pages */
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateTask from "./pages/CreateTask";

/* Global CSS */
import "./App.css";

function App() {
  return (
    <>
      {/* Header/Navbar */}
      <Header />

      {/* Main page content */}
      <div className="main-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-task" element={<CreateTask />} />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;

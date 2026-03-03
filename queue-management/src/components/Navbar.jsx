import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-indigo-300 shadow-md z-50">
      <div className="flex justify-between items-center px-12 py-6">

        {/* Logo */}
        <div className="text-2xl font-bold text-blue-800">
          SmartQueue Management
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-10 font-medium">

          <Link
            to="/"
            className="text-blue-800 hover:text-gray-200 transition"
          >
            Home
          </Link>

          

          {/* If Logged In → Show Username + Logout */}
          {token ? (
            <>
              <span className="text-blue-900 font-semibold">
                {userName}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-blue-800 hover:text-gray-200 transition"
            >
              Login
            </Link>

            
          )}




          {!token && (
  <Link
    to="/admin-login"
    className="text-blue-800 hover:text-gray-200 transition"
  >
    Admin
  </Link>
)}

          <Link
            to="/help"
            className="text-blue-800 hover:text-gray-200 transition"
          >
            Help
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
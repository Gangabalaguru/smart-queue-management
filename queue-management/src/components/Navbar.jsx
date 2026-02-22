import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-indigo-300 shadow-md z-50">
      
      <div className="flex justify-between items-center px-12 py-6">
        
        
        <div className="text-2xl font-bold text-blue-800">
          SmartQueue Management
        </div>
        <div className="flex items-center gap-10 font-medium">
  
  <Link 
    to="/" 
    className=" text-blue-800 hover:text-gray-200 transition"
  >
    Home
  </Link>

  <Link 
    to="/login" 
    className="text-blue-800 hover:text-gray-200 transition"
  >
    Login
  </Link>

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
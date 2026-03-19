import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedName = localStorage.getItem("userName");

    if (storedToken) {
      setIsLoggedIn(true);
      setUserName(storedName || "");
    } else {
      setIsLoggedIn(false);
    }
  }, []); // ✅ stable dependency (fixes your error)

  const handleFeatureClick = (route) => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate(route);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pt-32">

      {/* Main Content */}
      <div className="flex-grow">

        {/* ================= HERO SECTION ================= */}
        <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-28">

          {/* Left Content */}
          <div className="md:w-1/2">
            {isLoggedIn ? (
              <>
                <h1 className="text-4xl md:text-5xl font-bold text-blue-700 leading-tight">
                  Welcome Back, {userName} 👋
                </h1>

                <p className="mt-6 text-gray-600 text-lg">
                  Track your queue status and manage your tokens easily from your dashboard.
                </p>

                <div className="mt-8">
                  <button
                    onClick={() => navigate("/user-dashboard")}
                    className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
                  >
                    Go To Dashboard
                  </button>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-4xl md:text-5xl font-bold text-blue-700 leading-tight">
                  Smart & Efficient <br />
                  Queue Management
                </h1>

                <p className="mt-6 text-gray-600 text-lg">
                  Reduce waiting time, eliminate overcrowding, and improve
                  customer satisfaction with our real-time digital token system.
                </p>

                <div className="mt-8">
                  <button
                    onClick={() => navigate("/login")}
                    className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
                  >
                    Get Started
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition duration-500"></div>

              <img
                src="https://www.pickcel.com/blog/images/what-is-a-queue-management-system-for-hospitals.jpg"
                alt="Queue Illustration"
                className="relative w-full max-w-md lg:max-w-lg rounded-3xl shadow-2xl object-cover transform group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>

        </section>

        {/* ================= FEATURES (Only When Logged In) ================= */}
        {isLoggedIn && (
          <section className="bg-white py-20 px-8 md:px-16">
            <h2 className="text-3xl font-bold text-center text-blue-700 mb-16">
              Key Features
            </h2>

            <div className="grid md:grid-cols-3 gap-10">
              <div
  onClick={() => handleFeatureClick("/track")}
  className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition hover:scale-105 cursor-pointer"
>
  <h3 className="text-xl font-semibold text-blue-600 mb-3">
    Live Queue Monitor
  </h3>

  <p className="text-gray-600 text-sm leading-relaxed">
   
View real-time queue updates with auto-refresh and stay updated on current token movement.
  </p>

  <div className="mt-5 inline-block bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full">
    Live Progress
  </div>
</div>

      


              <div
                onClick={() => handleFeatureClick("/live")}
                className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition hover:scale-105 cursor-pointer"
              >
                <h3 className="text-xl font-semibold text-blue-600 mb-4">
                  Smart Queue Tracker
                </h3>
                <p className="text-gray-600">
                  Smart Queue Tracker
Track your position with a visual progress bar and get insights on your waiting time.
                </p>
                <div className="mt-5 inline-block bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full">
    Live Tracking
  </div>
              </div>

              <div
                onClick={() => handleFeatureClick("/history")}
                className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition hover:scale-105 cursor-pointer"
              >
                <h3 className="text-xl font-semibold text-blue-600 mb-4">
                  Token History
                </h3>
                <p className="text-gray-600">
                  View all your previously generated tokens and visit history.
                </p>
                <div className="mt-5 inline-block bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full">
    Token History
  </div>
              </div>

            </div>
          </section>
        )}

      </div>

      {/* ================= FOOTER ================= */}
      <footer className="bg-blue-600 text-white text-center py-7">
        ©{new Date().getFullYear()} SmartQueue Management System | All Rights Reserved
      </footer>

    </div>
  );
};

export default Landing;
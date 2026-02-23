import React from "react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-16 py-24">
        
        {/* Left Content */}
        <div className="md:w-1/2">
          <h1 className="text-5xl font-bold text-blue-700 leading-tight">
            Smart & Efficient <br />
            Queue Management
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Reduce waiting time, eliminate overcrowding, and improve
            customer satisfaction with our real-time digital token system.
          </p>

          <div className="mt-8 flex gap-6">
            <Link
              to="/token"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
              >
              Get Your Token
            </Link>

            <Link
              to="/admin-login"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              Admin Login
            </Link>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <img
            src="https://www.pickcel.com/blog/images/what-is-a-queue-management-system-for-hospitals.jpg"
            alt="Queue Illustration"
            className="w-96  h-96"
          />
        </div>
      </section>

      {/* Features Section */}
      {/* Features Section */}
<section className="bg-white py-20 px-16">
  <h2 className="text-3xl font-bold text-center text-blue-700 mb-16">
    Key Features
  </h2>

  <div className="grid md:grid-cols-3 gap-10">

    {/* Digital Token System */}
    <Link to="/track">
      <div className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer hover:scale-105">
        <h3 className="text-xl font-semibold text-blue-600 mb-4">
          Digital Token System
        </h3>
        <p className="text-gray-600">
          Track your token in real-time and monitor your queue position.
        </p>
      </div>
    </Link>

    {/* Live Notifications */}
    <Link to="/notific">
      <div className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer hover:scale-105">
        <h3 className="text-xl font-semibold text-blue-600 mb-4">
          Live Notifications
        </h3>
        <p className="text-gray-600">
          Get notified when your turn is approaching.
        </p>
      </div>
    </Link>

    {/* Token History */}
    <Link to="/history">
      <div className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition cursor-pointer hover:scale-105">
        <h3 className="text-xl font-semibold text-blue-600 mb-4">
          Token History
        </h3>
        <p className="text-gray-600">
          View your previously generated tokens and visit history.
        </p>
      </div>
    </Link>

  </div>
</section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-6 mt-10">
        ©{new Date().getFullYear()} SmartQueue Management System | All Rights Reserved
      </footer>

    </div>
  );
};

export default Landing;
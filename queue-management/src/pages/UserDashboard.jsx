import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();

  const [queueStatus, setQueueStatus] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const statusRes = await axios.get(
        "http://localhost:5000/api/token/queue-status",
        config
      );

      const historyRes = await axios.get(
        "http://localhost:5000/api/token/user-history",
        config
      );

      setQueueStatus(statusRes.data);
      setHistory(historyRes.data);
      setLoading(false);

    } catch (error) {
      console.error("Dashboard error:", error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleCancel = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/token/cancel-token", // ✅ fixed route
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      
      fetchData();

    } catch (err) {
      alert(err.response?.data?.message || "Cancel failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-32">
      <div className="max-w-6xl mx-auto px-6 space-y-8">

        {/* WELCOME */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex justify-between">
          <h3 className="text-2xl font-semibold">
            Welcome, {userName} 👋
          </h3>

          <button
            onClick={() => navigate("/generate-token")}
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg"
          >
            Generate Token
          </button>
        </div>

        {/* QUEUE STATUS */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-semibold mb-6">
            Ration Shop Queue Status
          </h3>

          {/* Shop Details */}
          <div className="mb-6 bg-gray-50 p-4 rounded-xl text-center">
            <p className="text-gray-500 text-sm">Shop Location</p>
            <h4 className="font-semibold text-lg">
              {queueStatus?.shopLocation}
            </h4>

            <p className="text-gray-500 text-sm mt-2">Your Ration Number</p>
            <h4 className="font-semibold text-lg">
              {queueStatus?.rationNumber}
            </h4>
          </div>

          {/* Queue Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

            <div className="bg-blue-50 p-4 rounded-xl">
              <p>Now Serving</p>
              <h4 className="text-2xl font-bold text-blue-600">
                TKN{queueStatus?.nowServing}
              </h4>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <p>Your Token</p>
              <h4 className="text-2xl font-bold text-green-600">
                TKN{queueStatus?.yourToken}
              </h4>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              <p>People Ahead</p>
              <h4 className="text-2xl font-bold text-yellow-600">
                {queueStatus?.peopleAhead}
              </h4>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <p>Estimated Time</p>
              <h4 className="text-2xl font-bold text-purple-600">
                {queueStatus?.estimatedTime} mins
              </h4>
            </div>

          </div>

          {/* Cancel Button */}
          {queueStatus?.yourToken && (
            <div className="mt-6 text-center">
              <button
                onClick={handleCancel}
                className="bg-red-600 text-white px-6 py-2 rounded-lg"
              >
                Cancel Token
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;
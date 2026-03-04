import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();

  const [queueStatus, setQueueStatus] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const email = localStorage.getItem("userEmail");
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading...
      </div>
    );
  }

  const handleCancel = async () => {
  try {
    await axios.put(
      "http://localhost:5000/cancel-token",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Token Cancelled Successfully");

    fetchData(); // refresh dashboard

  } catch (err) {
    alert(err.response?.data?.message || "Cancel failed");
  }
};

  return (
  <div className="min-h-screen bg-gray-100 pt-32">

    <div className="max-w-6xl mx-auto px-6 space-y-8">

      {/* WELCOME CARD */}
<div className="bg-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4">
  
  <h3 className="text-2xl font-semibold">
    Welcome, {userName} 👋
  </h3>

  <button
    onClick={() => navigate("/tokens")}
    className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
  >
    Generate New Token
  </button>

</div>

      {/* QUEUE STATUS */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
  <h3 className="text-xl font-semibold mb-6">
    Current Queue Status
  </h3>

  {/* NEW: Service Details */}
  <div className="mb-6 bg-gray-50 p-4 rounded-xl">
    <div className="grid md:grid-cols-3 gap-4 text-center">

      <div>
        <p className="text-gray-500 text-sm">Service</p>
        <h4 className="font-semibold capitalize text-lg">
          {queueStatus?.serviceType}
        </h4>
      </div>

      <div>
        <p className="text-gray-500 text-sm">Location</p>
        <h4 className="font-semibold text-lg">
          {queueStatus?.location}
        </h4>
      </div>

      <div>
        <p className="text-gray-500 text-sm">Purpose</p>
        <h4 className="font-semibold text-lg">
          {queueStatus?.purpose}
        </h4>
      </div>

    </div>
  </div>

  {/* Existing Grid */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

    <div className="bg-blue-50 p-4 rounded-xl">
      <p className="text-gray-600">Now Serving</p>
      <h4 className="text-2xl font-bold text-blue-600">
        TKN{queueStatus?.nowServing}
      </h4>
    </div>

    <div className="bg-green-50 p-4 rounded-xl">
      <p className="text-gray-600">Your Token</p>
      <h4 className="text-2xl font-bold text-green-600">
        TKN{queueStatus?.yourToken}
      </h4>
    </div>

    <div className="bg-yellow-50 p-4 rounded-xl">
      <p className="text-gray-600">People Ahead</p>
      <h4 className="text-2xl font-bold text-yellow-600">
        {queueStatus?.peopleAhead}
      </h4>
    </div>

    <div className="bg-purple-50 p-4 rounded-xl">
      <p className="text-gray-600">Estimated Time</p>
      <h4 className="text-2xl font-bold text-purple-600">
        {queueStatus?.estimatedTime}
      </h4>
    </div>

  </div>
  {/* 🔥 ADD CANCEL BUTTON HERE */}
{queueStatus?.yourToken && (
  <div className="mt-6 text-center">
    <button
      onClick={handleCancel}
      className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
    >
      Cancel Token
    </button>
  </div>
)}
</div>

      {/* TOKEN HISTORY */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-semibold mb-6">
          Token History
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Token No</th>
                <th className="p-3">Service</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {history.length > 0 ? (
                history.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">TKN{item.tokenNumber}</td>
                    <td className="p-3">{item.service}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          item.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    No History Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  </div>
);

  
};

export default UserDashboard;

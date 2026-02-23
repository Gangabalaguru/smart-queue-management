import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#ef4444", "#f59e0b"];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const socketRef = useRef(null);

  const [analytics, setAnalytics] = useState(null);
  const [currentServing, setCurrentServing] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ===============================
     AUTH CHECK
  =============================== */
  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth");
    if (isAuth !== "true") {
      navigate("/admin-login");
    }
  }, [navigate]);

  /* ===============================
     FETCH ANALYTICS
  =============================== */
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/analytics"
        );
        setAnalytics(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();

    socketRef.current = io("http://localhost:5000");

    socketRef.current.on("queueUpdate", (value) => {
      setCurrentServing(value);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  /* ===============================
     LOADING / ERROR UI
  =============================== */
  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-xl font-semibold">Loading Dashboard...</h1>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500">
        {error}
      </div>
    );

  const serviceData = Object.keys(
    analytics.serviceDistribution || {}
  ).map((key) => ({
    name: key,
    value: analytics.serviceDistribution[key]
  }));

  /* ===============================
     MAIN UI
  =============================== */
  return (
    <div className="min-h-screen bg-gray-100 p-25">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Smart Queue Admin Panel
          </h1>
          <p className="text-gray-500 mt-1">
            Real-time analytics & queue management
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/admin-queue")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Manage Queue
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("adminAuth");
              navigate("/admin-login");
            }}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <p className="text-gray-500">Currently Serving</p>
          <h2 className="text-4xl font-bold text-green-600 mt-2">
            #{currentServing}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <p className="text-gray-500">Total Tokens Today</p>
          <h2 className="text-4xl font-bold text-indigo-600 mt-2">
            {analytics.totalToday}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <p className="text-gray-500">Total Services</p>
          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {Object.keys(analytics.serviceDistribution).length}
          </h2>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-8">

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-6">
            Service Distribution
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {serviceData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-6">
            Peak Hours
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.peakHours || []}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="tokens"
                stroke="#6366f1"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
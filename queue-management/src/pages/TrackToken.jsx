import React, { useEffect, useState } from "react";
import axios from "axios";

const TrackToken = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/token/queue-status",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setData(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchQueue();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading tracker...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No tracking data available
      </div>
    );
  }

  // 🧠 Progress Calculation
  const total = data.peopleAhead + 1;
  const completed = total - (data.yourToken - data.nowServing);
  const progress = Math.min((completed / total) * 100, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8 text-center">

        <h2 className="text-2xl font-bold text-indigo-600 mb-6">
          Smart Queue Tracker
        </h2>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2 text-gray-600">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-5">
            <div
              className={`h-5 rounded-full transition-all duration-700 ${
                progress > 80
                  ? "bg-green-500"
                  : progress > 50
                  ? "bg-yellow-500"
                  : "bg-indigo-600"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Status */}
        <div className="text-lg font-medium">
          {progress >= 100 ? (
            <p className="text-green-600">🟢 It's your turn!</p>
          ) : progress > 80 ? (
            <p className="text-orange-500">⚡ Almost your turn</p>
          ) : (
            <p className="text-gray-600">⏳ Waiting in queue</p>
          )}
        </div>

        {/* Minimal Info */}
        <div className="mt-6 text-sm text-gray-500">
          Token #{data.yourToken}
        </div>

      </div>
    </div>
  );
};

export default TrackToken;
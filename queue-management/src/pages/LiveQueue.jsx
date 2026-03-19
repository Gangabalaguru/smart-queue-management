import React, { useEffect, useState } from "react";
import axios from "axios";

const LiveQueue = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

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
      setError("Failed to load queue");
    }
  };

  useEffect(() => {
    fetchQueue();

    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return <div className="text-center mt-20 text-red-500">{error}</div>;
  }

  if (!data) {
    return <div className="text-center mt-20">Loading queue...</div>;
  }

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center w-96">

        <h2 className="text-2xl font-bold text-indigo-600 mb-6">
          Live Queue Monitor
        </h2>

        <p className="text-lg">
          Now Serving: <strong>{data.nowServing}</strong>
        </p>

        <p className="text-lg mt-2">
          Your Token: <strong>{data.yourToken}</strong>
        </p>

        <p className="mt-4 text-green-600 font-semibold">
          People Ahead: {data.peopleAhead}
        </p>

        <p className="mt-2 text-indigo-500 font-medium">
          Estimated Time: {data.estimatedTime} mins
        </p>

        <p className="mt-3 text-xs text-gray-500">
          Auto-refresh every 5 seconds 🔄
        </p>

      </div>
    </div>
  );
};

export default LiveQueue;
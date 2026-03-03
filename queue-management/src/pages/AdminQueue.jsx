import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";

const AdminQueue = () => {
  const socketRef = useRef(null);
  const [currentServing, setCurrentServing] = useState(1);
  const navigate = useNavigate();

  // ✅ Protect Route
  useEffect(() => {
    const isAuth = localStorage.getItem("adminToken");
    if (isAuth !== "true") {
      navigate("/admin-login");
    }
  }, [navigate]);

  // ✅ Socket Setup
  useEffect(() => {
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

  const handleNext = () => {
    socketRef.current.emit("nextToken");
  };

  return (
    <div className="min-h-screen pt-24 flex justify-center items-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-3xl font-bold mb-6 text-indigo-600">
          Admin Queue Control
        </h2>

        <p className="text-xl mb-4">
          Currently Serving:
        </p>

        <h1 className="text-5xl font-bold text-green-600 mb-6">
          #{currentServing}
        </h1>

        <button
          onClick={handleNext}
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Call Next Token
        </button>
      </div>
    </div>
  );
};

export default AdminQueue;
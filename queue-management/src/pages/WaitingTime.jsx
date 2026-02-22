import React, { useEffect, useState } from "react";

const WaitingTime = () => {
  const [position, setPosition] = useState(5); // demo value
  const [avgTimePerUser] = useState(3); // minutes
  const [estimatedTime, setEstimatedTime] = useState(0);

  useEffect(() => {
    setEstimatedTime(position * avgTimePerUser);
  }, [position, avgTimePerUser]);

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">
          Estimated Waiting Time
        </h2>

        <p className="text-lg text-gray-700 mb-4">
          Your current queue position: <strong>{position}</strong>
        </p>

        <p className="text-xl font-semibold text-green-600">
          Estimated Waiting Time: {estimatedTime} minutes
        </p>
      </div>
    </div>
  );
};

export default WaitingTime;
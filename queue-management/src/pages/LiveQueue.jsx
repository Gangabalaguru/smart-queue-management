import React, { useState } from "react";

const LiveQueue = () => {
  const [currentToken] = useState(102);
  const [yourToken] = useState(108);

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">
          Live Queue Status
        </h2>

        <p className="text-lg">Currently Serving Token: <strong>{currentToken}</strong></p>
        <p className="text-lg mt-2">Your Token: <strong>{yourToken}</strong></p>
        <p className="mt-4 text-green-600 font-semibold">
          Tokens Ahead: {yourToken - currentToken}
        </p>
      </div>
    </div>
  );
};

export default LiveQueue;
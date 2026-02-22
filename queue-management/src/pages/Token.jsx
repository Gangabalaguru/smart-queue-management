import React, { useState, useEffect } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";
import { Link } from "react-router-dom";

const Token = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: ""
  });

  const [tokenData, setTokenData] = useState(null);
  const [currentServing, setCurrentServing] = useState(1);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await axios.post(
      "http://localhost:5000/generate-token",
      formData
    );

    setTokenData(response.data);
  };

  // Simulated live queue movement
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentServing((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const tokensAhead = tokenData
    ? tokenData.tokenNumber - currentServing
    : 0;

  const estimatedTime = tokensAhead * 3; // 3 mins per token

  return (
    <div className="min-h-screen bg-gray-100 pt-24 flex justify-center px-4">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">

        {!tokenData ? (
          <>
            <h2 className="text-3xl font-bold text-center text-indigo-600 mb-8">
              Get Your Token
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              <select
                name="service"
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              >
                <option value="">Select Service</option>
                <option value="General">General Inquiry</option>
                <option value="Account">Account Service</option>
                <option value="Support">Technical Support</option>
              </select>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Generate Token
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
              🎉 Token Generated Successfully
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

              {/* Token Info */}
              <div className="space-y-4">
                <p className="text-lg">
                  <strong>Token Number:</strong> #{tokenData.tokenNumber}
                </p>

                <p>
                  <strong>Currently Serving:</strong> #{currentServing}
                </p>

                <p>
                  <strong>Tokens Ahead:</strong> {tokensAhead > 0 ? tokensAhead : 0}
                </p>

                <p className="text-indigo-600 font-semibold">
                  Estimated Waiting Time: {estimatedTime > 0 ? estimatedTime : 0} minutes
                </p>

                <button
                  onClick={() => setTokenData(null)}
                  className="mt-4 bg-gray-500 text-white px-4 py-2 rounded-lg"
                >
                  Generate Another
                </button>
              </div>

              {/* QR Code */}
              <div className="flex flex-col items-center">
                <QRCodeCanvas
                  value={`Token:${tokenData.tokenNumber}`}
                  size={200}
                />
                <p className="mt-4 text-gray-600">
                  Scan this QR at the counter
                </p>
              </div>

            </div>

            {/* Token History Link */}
            <div className="text-center mt-10">
              <Link
                to="/history"
                className="text-indigo-600 font-semibold hover:underline"
              >
                View Token History →
              </Link>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Token;
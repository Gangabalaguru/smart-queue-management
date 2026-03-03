import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const GenerateToken = () => {
  const navigate = useNavigate();

  const [serviceType, setServiceType] = useState("");
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("");
  const [locationsList, setLocationsList] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Tamil Nadu Locations Data
  const data = {
    "ration-shop": [
      "Chennai - T Nagar Ration Shop",
      "Tambaram Ration Shop",
      "Coimbatore PDS Shop",
      "Madurai Ration Shop"
    ],
    hospital: [
      "Rajiv Gandhi GH - Chennai",
      "Stanley Hospital - Chennai",
      "GH Tambaram",
      "GH Madurai"
    ],
    government: [
      "Tahsildar Office - Chennai",
      "Sub Registrar Office - Tambaram",
      "Taluk Office - Madurai",
      "Collector Office - Coimbatore"
    ]
  };

  // Handle Service Change
  const handleServiceChange = (value) => {
    setServiceType(value);
    setLocationsList(data[value] || []);
    setLocation("");
  };

  // Generate Token
  const handleGenerate = async () => {
    if (!serviceType || !location || !purpose) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/generate-token",
        { serviceType, location, purpose },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(`Token Generated: TKN${res.data.tokenNumber}`);

      // Redirect to dashboard after 1 second
      setTimeout(() => {
        navigate("/user-dashboard");
      }, 1000);

    } catch (err) {
      setMessage(err.response?.data?.message || "Error generating token");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 space-y-4">

        <h2 className="text-xl font-bold text-center">
          Generate Token
        </h2>

        {/* Service Type */}
        <select
          className="w-full border p-2 rounded"
          value={serviceType}
          onChange={(e) => handleServiceChange(e.target.value)}
        >
          <option value="">Select Service</option>
          <option value="ration-shop">Ration Shop</option>
          <option value="hospital">Hospital</option>
          <option value="government">Government Office</option>
        </select>

        {/* Location */}
        {locationsList.length > 0 && (
          <select
            className="w-full border p-2 rounded"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Select Location</option>
            {locationsList.map((loc, index) => (
              <option key={index} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        )}

        {/* Purpose */}
        <input
          type="text"
          placeholder="Purpose (Treatment / Ration Buying / Document Work)"
          className="w-full border p-2 rounded"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
        />

        <button
          onClick={handleGenerate}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Generate Token
        </button>

        {message && (
          <p className="text-center text-green-600 font-semibold">
            {message}
          </p>
        )}

      </div>
    </div>
  );
};

export default GenerateToken;
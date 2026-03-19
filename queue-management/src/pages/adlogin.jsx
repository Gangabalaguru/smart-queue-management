import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminRegister = () => {
  const navigate = useNavigate();

  // Service and Location
  const [serviceType, setServiceType] = useState("");
  const [location, setLocation] = useState("");
  const [locationsList, setLocationsList] = useState([]);

  // Admin Details
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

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

  // Update locations based on service type
  const handleServiceChange = (value) => {
    setServiceType(value);
    setLocationsList(data[value] || []);
    setLocation(""); // reset location
  };

  // Handle Register Click
  const handleRegister = async () => {
    if (!name || !email || !serviceType || !location || !username || !password) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      // Call backend API
      const res = await axios.post("http://localhost:5000/admin-register", {
        name,
        email,
        serviceType,
        location,
        username,
        password
      });

      setMessage("Admin registered successfully!");

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/admin-login");
      }, 2000);

    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">

        <h2 className="text-2xl font-bold text-center mb-4">Admin Register</h2>

        {/* Admin Name */}
        <input
          type="text"
          placeholder="Admin Name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Admin Email */}
        <input
          type="email"
          placeholder="Email ID"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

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
            {locationsList.map((loc, idx) => (
              <option key={idx} value={loc}>{loc}</option>
            ))}
          </select>
        )}

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="w-full border p-2 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-indigo-500 text-white p-2 rounded hover:bg-indigo-600"
        >
          Register
        </button>

        {message && (
          <p className="text-center text-green-600 font-semibold">{message}</p>
        )}

        <p className="text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/entry" className="text-indigo-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminRegister;
import React, { useState } from "react";

const AdminLoginUI = () => {
  // Service and Location Selection
  const [serviceType, setServiceType] = useState("");
  const [location, setLocation] = useState("");
  const [locationsList, setLocationsList] = useState([]);

  // Admin Credentials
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

  // Handle Service Change
  const handleServiceChange = (value) => {
    setServiceType(value);
    setLocationsList(data[value] || []);
    setLocation(""); // reset location when service type changes
  };

  // Handle Login Click (for demo, no backend yet)
  const handleLogin = async () => {
  if (!serviceType || !location || !username || !password) {
    setMessage("Please fill all fields");
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/admin-login", {
      username,
      password
    });

    // Save admin token for protected routes
    localStorage.setItem("adminToken", res.data.token);

    // Optional: Save admin info in state or localStorage
    localStorage.setItem("adminService", res.data.serviceType);
    localStorage.setItem("adminLocation", res.data.location);

    setMessage(`Logged in as ${res.data.username}`);

    // Redirect to Admin Dashboard
    setTimeout(() => {
      navigate("/admin-dashboard");
    }, 1000);

  } catch (err) {
    setMessage(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">

        <h2 className="text-xl font-bold text-center">Admin Login</h2>

        {/* Service Type Dropdown */}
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

        {/* Location Dropdown */}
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

        {/* Admin Username */}
        <input
          type="text"
          placeholder="Admin Username"
          className="w-full border p-2 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Admin Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-500 text-white p-2 rounded hover:bg-indigo-600"
        >
          Login
        </button>

        {message && (
          <p className="text-center text-green-600 font-semibold">{message}</p>
        )}
      </div>
    </div>
  );
};

export default AdminLoginUI;
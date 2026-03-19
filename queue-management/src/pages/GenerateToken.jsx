import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const GenerateToken = () => {
  const navigate = useNavigate();

  const [shops, setShops] = useState([]);
  const [district, setDistrict] = useState("");
  const [taluk, setTaluk] = useState("");
  const [shop, setShop] = useState(null);
  const [filteredTaluks, setFilteredTaluks] = useState([]);
  const [filteredShops, setFilteredShops] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  // ✅ Fetch shops
  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/shops");
        setShops(res.data);
      } catch (err) {
        console.error("Error fetching shops");
      }
    };

    fetchShops();
  }, []);

  // ✅ Unique Districts
  const districts = [...new Set(shops.map((s) => s.district))];

  // ✅ Handle District Change
  const handleDistrictChange = (value) => {
    setDistrict(value);
    setTaluk("");
    setShop(null);
    setSelectedSlot("");

    const taluks = [
      ...new Set(
        shops
          .filter((s) => s.district === value)
          .map((s) => s.taluk)
      )
    ];

    setFilteredTaluks(taluks);
    setFilteredShops([]);
  };

  // ✅ Handle Taluk Change
  const handleTalukChange = (value) => {
    setTaluk(value);
    setShop(null);
    setSelectedSlot("");

    const shopsList = shops.filter(
      (s) => s.district === district && s.taluk === value
    );

    setFilteredShops(shopsList);
  };

  // ✅ Handle Shop Select
  const handleShopChange = (value) => {
    const selected = filteredShops.find(
      (s) => s.shopName === value
    );
    setShop(selected);
    setSelectedSlot("");
  };

  // ✅ Generate Token
  const handleGenerate = async () => {
    if (!district || !taluk || !shop) {
      setIsError(true);
      setMessage("Please select district, taluk, and shop");
      return;
    }

    if (!selectedSlot) {
      setIsError(true);
      setMessage("Please select time slot");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/token/generate-token",
        {
          shopLocation: `${shop.district} - ${shop.shopName}`,
          timeSlot: selectedSlot
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setIsError(false);
      setMessage(
        `✅ Token Generated: TKN${res.data.tokenNumber} | ${selectedSlot}`
      );

      setTimeout(() => navigate("/user-dashboard"), 1500);

    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || "❌ Error generating token");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96 space-y-4">

        <h2 className="text-xl font-bold text-center">
          Smart Ration Token System
        </h2>

        {/* District */}
        <select
          className="w-full border p-2 rounded"
          value={district}
          onChange={(e) => handleDistrictChange(e.target.value)}
        >
          <option value="">Select District</option>
          {districts.map((d, i) => (
            <option key={i}>{d}</option>
          ))}
        </select>

        {/* Taluk */}
        {district && (
          <select
            className="w-full border p-2 rounded"
            value={taluk}
            onChange={(e) => handleTalukChange(e.target.value)}
          >
            <option value="">Select Taluk</option>
            {filteredTaluks.map((t, i) => (
              <option key={i}>{t}</option>
            ))}
          </select>
        )}

        {/* Shop */}
        {taluk && (
          <select
            className="w-full border p-2 rounded"
            onChange={(e) => handleShopChange(e.target.value)}
          >
            <option value="">Select Shop</option>
            {filteredShops.map((s, i) => (
              <option key={i}>{s.shopName}</option>
            ))}
          </select>
        )}

        {/* Shop Details */}
        {shop && (
          <div className="bg-green-50 p-3 rounded text-center">
            <h4 className="font-semibold">{shop.shopName}</h4>
            <p className="text-xs text-gray-500">
              {shop.village}, {shop.taluk}, {shop.district}
            </p>
          </div>
        )}

        {/* Time Slot */}
        {shop && (
          <select
            className="w-full border p-2 rounded"
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value)}
          >
            <option value="">Select Time Slot</option>
            {shop.availableSlots.map((slot, index) => (
              <option key={index}>{slot}</option>
            ))}
          </select>
        )}

        {/* Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Generating..." : "Generate Token"}
        </button>

        {/* Message */}
        {message && (
          <div
            className={`text-center p-2 rounded text-sm font-semibold ${
              isError
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-700"
            }`}
          >
            {message}
          </div>
        )}

      </div>
    </div>
  );
};

export default GenerateToken;
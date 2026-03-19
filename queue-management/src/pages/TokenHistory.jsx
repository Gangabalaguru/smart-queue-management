import React, { useEffect, useState } from "react";
import axios from "axios";

const TokenHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/token/user-history",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setHistory(res.data);
      } catch (err) {
        console.log(err);
        setError("Failed to load history");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  // 🔄 Loading
  if (loading) {
    return (
      <div className="text-center mt-20">
        Loading history...
      </div>
    );
  }

  // ❌ Error
  if (error) {
    return (
      <div className="text-center mt-20 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 bg-gray-100 px-6">
      <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">
        Token History
      </h2>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">

        {history.length === 0 ? (
          <p className="text-center text-gray-500">
            No token history found
          </p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3">Token</th>
                <th>Ration Number</th>
                <th>Shop</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {history.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="py-3">#{item.tokenNumber}</td>
                  <td>{item.rationNumber}</td>
                  <td>{item.shopLocation}</td>
                  <td className={
                    item.status === "waiting"
                      ? "text-yellow-600"
                      : item.status === "completed"
                      ? "text-green-600"
                      : "text-red-600"
                  }>
                    {item.status}
                  </td>
                  <td>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
};

export default TokenHistory;
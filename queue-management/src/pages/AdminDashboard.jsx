import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {

  const [tokens, setTokens] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTokens();
  }, []);

  const fetchTokens = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/admin/tokens",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTokens(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const completeToken = async (id) => {
    await axios.put(
      `http://localhost:5000/admin/complete/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchTokens();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h2 className="text-2xl font-bold mb-6">
        Admin Queue Dashboard
      </h2>

      <div className="bg-white shadow rounded-xl p-6">

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Token No</th>
              <th className="p-3">User</th>
              <th className="p-3">Purpose</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {tokens.length > 0 ? (
              tokens.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="p-3">
                    TKN{item.tokenNumber}
                  </td>
                  <td className="p-3">
                    {item.user?.name}
                  </td>
                  <td className="p-3">
                    {item.purpose}
                  </td>
                  <td className="p-3 capitalize">
                    {item.status}
                  </td>
                  <td className="p-3">
                    {item.status === "waiting" && (
                      <button
                        onClick={() => completeToken(item._id)}
                        className="bg-green-600 text-white px-4 py-1 rounded"
                      >
                        Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No tokens found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
};

export default AdminDashboard;
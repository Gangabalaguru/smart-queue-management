import React from "react";

const TokenHistory = () => {
  const history = [
    { token: 101, service: "General", date: "2026-02-10" },
    { token: 108, service: "Account", date: "2026-02-15" }
  ];

  return (
    <div className="min-h-screen pt-24 bg-gray-100 px-6">
      <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">
        Token History
      </h2>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-3">Token</th>
              <th>Service</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-3">{item.token}</td>
                <td>{item.service}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TokenHistory;
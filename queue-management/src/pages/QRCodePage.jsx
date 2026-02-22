import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

const QRCodePage = () => {
  const [token] = useState("Token-108");

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">
          Your Token QR Code
        </h2>

        <QRCodeCanvas value={token} size={200} />

        <p className="mt-4 text-gray-600">Scan this QR at the counter</p>
      </div>
    </div>
  );
};

export default QRCodePage;
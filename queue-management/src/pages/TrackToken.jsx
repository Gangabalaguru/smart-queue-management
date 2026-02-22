import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Link } from "react-router-dom";

const TrackToken = () => {

  const tokenData = { tokenNumber: 108 };
  const currentServing = 102;
  const tokensAhead = tokenData.tokenNumber - currentServing;
  const estimatedTime = tokensAhead * 3;

  return (
    <div className="min-h-screen bg-gray-100 pt-24 flex justify-center px-4">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-10">

        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-10">
          Live Token Tracking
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
              <strong>Tokens Ahead:</strong> {tokensAhead}
            </p>

            <p className="text-indigo-600 font-semibold">
              Estimated Waiting Time: {estimatedTime} minutes
            </p>

            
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

        

      </div>
    </div>
  );
};

export default TrackToken;
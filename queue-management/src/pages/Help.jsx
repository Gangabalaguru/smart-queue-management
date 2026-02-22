import React from "react";

const Help = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-6 pt-24 pb-16">

      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-indigo-600">
          Help & Support
        </h1>
        <p className="mt-4 text-gray-600">
          Find answers to common questions about SmartQueue Management.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto space-y-6">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg text-indigo-600">
            How do I generate a token?
          </h3>
          <p className="text-gray-600 mt-2">
            Click on the "Get Token" button from the navigation bar,
            fill in your details, and your token will be generated instantly.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg text-indigo-600">
            How can I check my queue status?
          </h3>
          <p className="text-gray-600 mt-2">
            You can view live queue updates and estimated waiting time
            directly on the dashboard after generating your token.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg text-indigo-600">
            What if I miss my turn?
          </h3>
          <p className="text-gray-600 mt-2">
            If you miss your turn, you may need to generate a new token
            depending on the organization's policy.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg text-indigo-600">
            How do I contact support?
          </h3>
          <p className="text-gray-600 mt-2">
            You can reach our support team using the contact details below.
          </p>
        </div>

      </div>

      {/* Contact Section */}
      <div className="max-w-4xl mx-auto mt-16 bg-indigo-400 shadow-md  text-white p-8 rounded-xl text-center shadow-lg">
        <h2 className="text-2xl font-bold mb-4">
          Need Further Assistance?
        </h2>
        <p className="mb-2">
          📧 Email: support@smartqueue.com
        </p>
        <p>
          📞 Phone: +91 98765 43210
        </p>
      </div>

    </div>
  );
};

export default Help;
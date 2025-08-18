import React from 'react';
import { RiAdminLine } from "react-icons/ri";

const EnjoyAdminFeature = () => {
  return (
    <div className="my-8 w-full max-w-md bg-base-200 rounded-xl shadow-lg overflow-hidden border border-gray-300">
      {/* Header */}
      <div className="bg-red-100 px-6 py-4 flex items-center gap-3 border-b border-gray-300">
        <RiAdminLine color="#f52100" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Admin Features</h2>
      </div>

      {/* Body */}
      <div className="px-6 py-4 space-y-4">
        <p className="text-gray-700 text-base">
          To enjoy full admin features, you can login using the credentials below. 
          Admin access allows you to manage users, posts, and view analytics.
        </p>

        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Login Credentials:</h3>
          <ul className="text-gray-700 space-y-1 text-base">
            <li><span className="font-medium">Email:</span> admin@gmail.com</li>
            <li><span className="font-medium">Password:</span> 123456@#</li>
          </ul>
        </div>

        <p className="text-sm text-gray-500">
          ⚠️ Please do not share these credentials publicly. This login is for testing purposes only.
        </p>
      </div>

      {/* Footer / Note */}
      <div className="bg-gray-100 px-6 py-3 border-t border-gray-300 text-gray-600 text-sm">
        Tip: Use this admin account to explore dashboard features, manage users, and moderate posts.
      </div>
    </div>
  );
};

export default EnjoyAdminFeature;

import React from 'react';
import { FaClock } from 'react-icons/fa';

const RecentPost = () => {
  return (
    <div className="bg-base-200 rounded-lg shadow-md p-4 w-full max-w-sm">
      <h2 className="text-lg font-bold mb-3">Recent Posts</h2>

      <ul className="space-y-3">
        {/* Post Item */}
        <li className="border-b border-base-300 pb-2">
          <a href="#" className="font-medium text-sm text-blue-600 hover:underline block">
            What is the best way to learn React in 2025?
          </a>
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            <FaClock className="w-3 h-3" />
            <span>2 hours ago</span>
            •
            <span>by Yusuf_Dev</span>
          </div>
        </li>

        {/* Repeatable Items */}
        <li className="border-b border-base-300 pb-2">
          <a href="#" className="font-medium text-sm text-blue-600 hover:underline block">
            Why is MongoDB so popular among startups?
          </a>
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            <FaClock className="w-3 h-3" />
            <span>5 hours ago</span>
            •
            <span>by Anika99</span>
          </div>
        </li>

        <li className="border-b border-base-300 pb-2">
          <a href="#" className="font-medium text-sm text-blue-600 hover:underline block">
            Best VS Code extensions for full-stack developers?
          </a>
          <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
            <FaClock className="w-3 h-3" />
            <span>8 hours ago</span>
            •
            <span>by DevSamir</span>
          </div>
        </li>

        {/* Add more static entries as needed */}
      </ul>
    </div>
  );
};


export default RecentPost;
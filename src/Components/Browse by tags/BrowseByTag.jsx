import React from 'react';
import { FaTag } from 'react-icons/fa';

const exampleTags = [
  'React',
  'JavaScript',
  'Node.js',
  'MongoDB',
  'CSS',
  'HTML',
  'Tailwind',
  'Full Stack',
  'API',
  'Web Development'
];

const BrowseByTag = () => {
  return (
    <div className="flex my-10 flex-col md:flex-row bg-white rounded-2xl shadow-xl p-6 gap-6 w-full max-w-5xl mx-auto">
      
      {/* Left Section - Title & Description (golden ratio: ~38%) */}
      <div className="md:w-[38%] flex flex-col justify-center gap-4">
        <h2 className="text-3xl font-bold text-gray-900">
          Browse by Tag
        </h2>
        <p className="text-gray-600 text-sm">
          Discover posts by popular topics. Click on a tag to explore content you love.
        </p>
      </div>

      {/* Right Section - Tags (golden ratio: ~62%) */}
      <div className="md:w-[62%] flex flex-wrap gap-3 items-start">
        {exampleTags.map((tag, index) => (
          <button
            key={index}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-600 via-red-500 to-red-400 text-white font-medium hover:scale-105 transition-transform duration-200 shadow-md"
          >
            <FaTag className="text-white" />
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BrowseByTag;

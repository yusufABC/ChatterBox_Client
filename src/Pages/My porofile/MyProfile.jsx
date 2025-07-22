import React from 'react';
import { FaCrown, FaMedal, FaComment, FaArrowUp, FaTags } from 'react-icons/fa';
import UseAuth from '../../Hooks/UseAuth';

const MyProfile = () => {
  const { user } = UseAuth();

  // Dummy recent post data (replace with real fetch later)
  const recentPosts = [
    {
      id: 1,
      title: 'Why React is Awesome',
      tags: ['react', 'frontend'],
      upvotes: 24,
      comments: 6,
      time: '2h ago',
    },
    {
      id: 2,
      title: 'Node vs Deno',
      tags: ['nodejs', 'backend'],
      upvotes: 18,
      comments: 3,
      time: '6h ago',
    },
    {
      id: 3,
      title: 'Tailwind vs Bootstrap',
      tags: ['tailwind', 'css'],
      upvotes: 31,
      comments: 7,
      time: '1d ago',
    },
  ];

  // Mock membership status (replace with dynamic logic later)
  const isMember = user?.isMember; // e.g., coming from backend
  const badge = isMember ? 'Gold' : 'Bronze';

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10">
      {/* Profile Header */}
      <div className="bg-base-200 p-6 rounded-lg shadow flex flex-col md:flex-row items-center gap-6">
        <img
          src={user?.photoURL || 'https://via.placeholder.com/100'}
          alt="User"
          className="w-24 h-24 rounded-full ring ring-primary"
        />
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{user?.displayName || 'Anonymous'}</h2>
          <p className="text-gray-500">{user?.email || 'No email found'}</p>

          {/* Badge Section */}
          <div className="mt-3 flex items-center gap-3">
            {badge === 'Bronze' && (
              <span className="badge badge-warning gap-1">
                <FaMedal className="text-yellow-600" /> Bronze Badge
              </span>
            )}
            {badge === 'Gold' && (
              <span className="badge badge-accent gap-1">
                <FaCrown className="text-yellow-400" /> Gold Member
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Recent Posts Section */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">My Recent Posts</h3>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <div
              key={post.id}
              className="bg-base-100 p-4 rounded shadow border border-base-300"
            >
              <h4 className="text-lg font-semibold">{post.title}</h4>
              <div className="flex flex-wrap gap-2 text-sm mt-1">
                {post.tags.map((tag, idx) => (
                  <span key={idx} className="badge badge-outline">
                    <FaTags className="mr-1" /> {tag}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <FaArrowUp /> {post.upvotes}
                </span>
                <span className="flex items-center gap-1">
                  <FaComment /> {post.comments}
                </span>
                <span>{post.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;

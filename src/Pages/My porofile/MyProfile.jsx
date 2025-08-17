import React, { useEffect, useState } from 'react';
import { FaCrown, FaMedal, FaComment, FaArrowUp, FaTags, FaGem, FaStar } from 'react-icons/fa';
import UseAuth from '../../Hooks/UseAuth';

const MyProfile = () => {
  const { user } = UseAuth();
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch recent posts from backend
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        if (!user) return;
        const res = await fetch(`${import.meta.env.VITE_API_URL}/posts-user?email=${user.email}`);
        const data = await res.json();
        setRecentPosts(data || []);
      } catch (err) {
        console.error('Failed to fetch posts', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [user]);

  // Determine membership badge
  const renderBadge = () => {
    switch (user.membership?.toLowerCase()) {
      case "gold":
        return (
          <span className="flex w-44 items-center gap-1 bg-yellow-500 text-white px-2 py-1 rounded">
            <FaCrown /> Gold Member
          </span>
        );
      case "platinum":
        return (
          <span className="flex w-44 items-center gap-1 bg-purple-600 text-white px-2 py-1 rounded">
            <FaGem /> Platinum Member
          </span>
        );
      default:
        return (
          <span className="flex w-44 items-center gap-1 bg-gray-300 text-gray-700 px-2 py-1 rounded">
            <FaStar /> Basic Member
          </span>
        );
    }
  };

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
          {/* Membership Badge */}
          <div className="mt-3">{renderBadge()}</div>
        </div>
      </div>

      {/* Recent Posts Section */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">My Recent Posts</h3>
        {loading ? (
          <p>Loading posts...</p>
        ) : recentPosts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post._id} className="bg-base-100 p-4 rounded shadow border border-base-300">
                <h4 className="text-lg font-semibold">{post.postTitle}</h4>
                <div className="flex flex-wrap gap-2 text-sm mt-1">
                  {post.tag?.labels?.map((tag, idx) => (
                    <span key={idx} className="badge badge-outline">
                      <FaTags className="mr-1" /> {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <FaArrowUp /> {post.upVote || 0}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaComment /> {post.commentCount || 0}
                  </span>
                  <span>{new Date(post.creation_date).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;

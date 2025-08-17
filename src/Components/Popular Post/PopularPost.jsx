import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { FaClock, FaFire } from 'react-icons/fa';

const PopularPost = () => {
  const { data: posts = [], isLoading, isError } = useQuery({
    queryKey: ['popularPosts'],
    queryFn: async () => {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/posts/popular`);
      if (!res.ok) throw new Error('Failed to fetch popular posts');
      return res.json();
    },
  });

  if (isLoading)
    return <p className="text-center text-gray-500">Loading popular posts...</p>;
  if (isError)
    return <p className="text-center text-red-500">Failed to load popular posts.</p>;

  return (
    <div className="w-full max-w-md bg-base-200 rounded-lg shadow-md overflow-hidden">
      <h2 className="text-3xl font-bold mb-4 px-4 pt-4 flex items-center gap-3"><FaFire color='#f52100' />Popular Posts</h2>
      <ul className="space-y-4 px-4 pb-4">
        {posts.map((post) => (
          <li
            key={post._id}
            className="flex flex-col md:flex-row items-start gap-4 border-b border-base-300 pb-4 last:border-b-0"
          >
            {/* Author Image */}
            <img
              src={post.authorImage}
              alt={post.authorName}
              className="w-16 h-16 rounded-full object-cover"
            />

            {/* Post Content */}
            <div className="flex-1 flex flex-col justify-between">
              <a
                href={`/posts/${post._id}`}
                className="font-semibold text-lg hover:underline mb-1"
              >
                {post.postTitle}
              </a>

              <p className="text-sm text-gray-600 mb-2">{post.postDescription}</p>

              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                <FaClock className="w-3 h-3" />
                <span>{new Date(post.creation_date).toLocaleString()}</span> •
                <span>by {post.authorName}</span> •
                {post.tag && (
                  <span className="bg-gradient-to-r from-red-600  to-red-300 text-secondary  px-2 py-2 rounded text-xs">
                    {post.tag.value}
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PopularPost;

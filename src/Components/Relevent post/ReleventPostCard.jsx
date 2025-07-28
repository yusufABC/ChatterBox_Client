import React, { useState } from 'react';
import { usePosts } from '../../Hooks/usePost';
import PostCard from '../posts/PostCard';

const RelevantPosts = () => {
  const [sortByPopularity, setSortByPopularity] = useState(false);
  const { data: posts = [], isLoading, isError } = usePosts(sortByPopularity);

  if (isLoading) return <p className="text-center py-6">Loading posts...</p>;
  if (isError) return <p className="text-center text-red-500">Failed to load posts.</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      <div className="flex justify-end">
        <button
          className="btn btn-sm btn-outline"
          onClick={() => setSortByPopularity(p => !p)}
        >
          {sortByPopularity ? 'Sort by Recent' : 'Sort by Popularity'}
        </button>
      </div>

      {posts.map(post => (
        <PostCard key={post._id} post={post} />
      ))}

      {posts.length === 0 && (
        <p className="text-center text-gray-500 py-6">No posts found.</p>
      )}
    </div>
  );
};

export default RelevantPosts;

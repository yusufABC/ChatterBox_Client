import React, { useState } from 'react';
import { usePosts } from '../../Hooks/usePost';
import PostCard from '../posts/PostCard';

const ReleventPostsList = () => {
  const [sortByPopularity, setSortByPopularity] = useState(false);
  const [searchTag, setSearchTag] = useState('');
  const { data: posts = [], isLoading, isError } = usePosts(sortByPopularity, searchTag);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <h2 className="text-xl font-semibold text-gray-800">Relevant Posts for You</h2>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search by tag..."
            className="input input-sm input-bordered"
            value={searchTag}
            onChange={(e) => setSearchTag(e.target.value)}
          />
          <button
            className="btn btn-sm btn-outline"
            onClick={() => setSortByPopularity(p => !p)}
          >
            {sortByPopularity ? 'Sort by Recent' : 'Sort by Popularity'}
          </button>
        </div>
      </div>

      {/* Render Logic */}
      {isLoading && <p className="text-center text-gray-500">Loading posts...</p>}
      {isError && <p className="text-center text-red-500">Error loading posts.</p>}
      {!isLoading && !isError && (
        posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {posts.map(post => <PostCard key={post._id} post={post} />)}
          </div>
        ) : (
          <p className="text-center text-gray-500">No posts found for this tag.</p>
        )
      )}
    </div>
  );
};

export default ReleventPostsList;

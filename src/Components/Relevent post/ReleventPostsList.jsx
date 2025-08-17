import React, { useState } from 'react';
import { usePosts } from '../../Hooks/usePost';
import PostCard from '../posts/PostCard';

const ReleventPostsList = () => {
  const [sortByPopularity, setSortByPopularity] = useState(false);
  const [searchTag, setSearchTag] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10; // Number of posts per page

  const { data: posts = [], isLoading, isError } = usePosts(sortByPopularity, searchTag);

  // Pagination Logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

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
            onChange={(e) => {
              setSearchTag(e.target.value);
              setCurrentPage(1); // reset page on search
            }}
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
          <>
            <div className="grid grid-cols-1 gap-4">
              {currentPosts.map(post => <PostCard key={post._id} post={post} />)}
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-center items-center gap-2 mt-4">
              <button
                className="btn btn-sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, idx) => (
                <button
                  key={idx + 1}
                  className={`btn btn-sm ${currentPage === idx + 1 ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => handlePageChange(idx + 1)}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                className="btn btn-sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-500">No posts found for this tag.</p>
        )
      )}
    </div>
  );
};

export default ReleventPostsList;

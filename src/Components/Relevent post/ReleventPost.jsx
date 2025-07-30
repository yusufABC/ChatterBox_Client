import React, { useEffect, useState } from 'react'
import RecentPost from '../Recent post/RecentPost'
import ReleventPostsList from './ReleventPostsList'

const ReleventPost = ({ posts = [] }) => {
  const [defaultPosts, setDefaultPosts] = useState([])

  useEffect(() => {
    if (posts.length === 0) {
      fetch(`${import.meta.env.VITE_API_URL}/posts/search`)
        .then(res => res.json())
        .then(data => setDefaultPosts(data))
        .catch(err => console.error('Failed to load posts:', err))
    }
  }, [posts])

  // 🔒 Deduplicate by _id
  const rawPosts = posts.length > 0 ? posts : defaultPosts
  const postsToRender = Array.from(new Map(rawPosts.map(p => [p._id, p])).values())

  return (
    <div className="my-8 ">
      <h2 className="text-2xl font-bold mb-2 text-gray-800">
        Relevant Posts for You
      </h2>
      <p className="text-sm text-gray-500 mb-5">
        {posts.length > 0 ? 'Search results based on your tag' : 'Based on your recent activity'}
      </p>

      {posts.length === 0 && defaultPosts.length === 0 && (
        <p className="text-center text-gray-600 my-8">Loading posts...</p>
      )}

      {posts.length > 0 && postsToRender.length === 0 && (
        <p className="text-center text-red-500 my-8">No posts found for your search.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center ">
   <div className="my-8">
      <ReleventPostsList/>
    </div>

        <div>
          <RecentPost />
        </div>
      </div>
    </div>
  )
}


export default ReleventPost

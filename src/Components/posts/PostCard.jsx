import React, { useState } from 'react';
import UseAuth from '../../Hooks/UseAuth';
import CommentSection from './CommentSection';
import { useVote } from '../../Hooks/useVote';
import ShareModal from '../../Shared/Button/ShareModal';
import { PiArrowFatUp, PiArrowFatDown } from "react-icons/pi";
import { FaComment, FaShare, FaBookmark } from 'react-icons/fa';

const PostCard = ({ post }) => {
  const [openShare, setOpenShare] = useState(false);
  const [openComments, setOpenComments] = useState(false);
  const { mutate: vote } = useVote();
  const { user } = UseAuth();

  return (
    <div className="flex flex-col md:flex-row bg-base-100 rounded-2xl shadow-lg p-6 gap-6 w-full max-w-4xl mx-auto">
      
      {/* Votes */}
      <div className="flex flex-col items-center gap-1 text-gray-500 md:w-[12%] flex-shrink-0">
        <button
          className="hover:text-blue-500"
          onClick={() => vote({ postId: post._id, type: 'up', userEmail: user?.email })}
        >
          <PiArrowFatUp size={25} />
        </button>
        <span className="text-sm font-semibold">{post.upVote || 0}</span>
        <button
          className="hover:text-error"
          onClick={() => vote({ postId: post._id, type: 'down', userEmail: user?.email })}
        >
          <PiArrowFatDown size={25} />
        </button>
      </div>

      {/* Content + Buttons */}
      <div className="flex-1 md:w-[88%] flex flex-col gap-4">

        {/* Author Info */}
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <img
            src={post.authorImage || 'https://i.pravatar.cc/150'}
            alt={post.authorName || 'Author'}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-gray-700 font-medium">{post.authorName || 'Unknown'}</span>
          <span>• {new Date(post.creation_date).toLocaleString()}</span>
        </div>

        {/* Post Title */}
        <h3 className="font-semibold text-lg text-gray-900">{post.postTitle}</h3>

        {/* Post Content / Description */}
        <p className="text-gray-700 text-sm">{post.postDescription}</p>

        {/* Tags */}
        {post.tag && (
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="badge badge-ghost badge-sm text-xs">#{post.tag?.label || post.tag}</span>
          </div>
        )}

        {/* Share / Save / Comment Buttons inline with icons */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
          <button
            onClick={() => setOpenShare(true)}
            className="hover:underline flex items-center gap-1"
          >
            <FaShare /> Share
          </button>

          <button className="hover:underline flex items-center gap-1">
            <FaBookmark /> Save
          </button>

          <button
            onClick={() => setOpenComments(!openComments)}
            className="hover:underline flex items-center gap-1"
          >
            <FaComment /> {openComments ? 'Hide Comments' : 'Comments'}
          </button>
        </div>

        {/* Share Modal */}
        {openShare && (
          <ShareModal
            postId={post._id}
            postTitle={post.postTitle}
            onClose={() => setOpenShare(false)}
          />
        )}

        {/* Comments Section below content */}
        {openComments && (
          <div className="mt-4">
            <CommentSection postId={post._id} user={user} />
          </div>
        )}

      </div>
    </div>
  );
};

export default PostCard;

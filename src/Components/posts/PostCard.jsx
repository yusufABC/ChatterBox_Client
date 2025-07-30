import React, { useState } from 'react';

import UseAuth from '../../Hooks/UseAuth';
import CommentSection from './CommentSection';
import { useVote } from '../../Hooks/useVote';
import ShareButton from '../../Shared/Button/ShareButton';
import ShareModal from '../../Shared/Button/ShareModal';
import { PiArrowFatUp,PiArrowFatDown  } from "react-icons/pi";
const PostCard = ({ post }) => {
  const [openShare, setOpenShare] = useState(false);
  const { mutate: vote } = useVote();
  const { user } = UseAuth();

  return (
   <div className="flex flex-col sm:flex-row bg-base-100 rounded-2xl shadow-lg p-6 gap-6 w-full max-w-4xl mx-auto">

      {/* Votes */}
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <button
          className="hover:text-blue-500"
onClick={() => vote({ postId: post._id, type: 'up', userEmail: user?.email })}

        >
          <PiArrowFatUp size={25}  />
        </button>
        <span className="text-sm font-semibold">{post.upVote || 0}</span>
        <button
          className="hover:text-error"
         onClick={() => vote({ postId: post._id, type: 'down', userEmail: user?.email })}

        >
         <PiArrowFatDown size={25}  />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <img
            src={post.authorImage || 'https://i.pravatar.cc/150'}
            alt={post.authorName || 'Author'}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-gray-700 font-medium">
            {post.authorName || 'Unknown'}
          </span>
          <span>• {new Date(post.creation_date).toLocaleString()}</span>
        </div>

        <h3 className="font-semibold text-base text-gray-900 mb-1">
          {post.postTitle}
        </h3>

        {post.tag && (
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="badge badge-ghost badge-sm text-xs">
              #{post.tag?.label || post.tag}
            </span>
          </div>
        )}

        <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
          <button onClick={() => setOpenShare(true)} className="hover:underline">Share</button>
          <button className="hover:underline">Save</button>


        </div>

        {openShare && (
          <ShareModal
            postId={post._id}
            postTitle={post.postTitle}
            onClose={() => setOpenShare(false)}
          />
        )}

        {/* Comments */}
        <CommentSection postId={post._id} user={user} />
      </div>
    </div>
  );
};

export default PostCard;

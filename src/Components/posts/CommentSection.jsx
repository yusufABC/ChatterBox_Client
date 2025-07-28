import React, { useState } from 'react';
import { useComments } from '../../Hooks/useComments';

const CommentSection = ({ postId, user }) => {
  const { comments, isLoading, addComment, isAdding } = useComments(postId);
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!user) return; // optionally show login modal
    if (!text.trim()) return;

    addComment({
      postId,
      userEmail: user.email,
      userName: user.displayName || 'Anonymous',
      text,
    });
    setText('');
  };

  return (
    <div className="mt-4">
      <h4 className="font-bold mb-2">Comments ({comments.length})</h4>

      {isLoading ? (
        <p>Loading comments...</p>
      ) : (
        comments.map((c) => (
          <div key={c._id} className="p-2 border-b text-sm">
            <p className="text-gray-800">
              <span className="font-semibold">{c.userName}</span>{' '}
              <span className="text-gray-400 text-xs">
                • {new Date(c.createdAt).toLocaleString()}
              </span>
            </p>
            <p className="text-gray-700">{c.text}</p>
          </div>
        ))
      )}

      <div className="flex gap-2 mt-3">
        <input
          type="text"
          className="input input-bordered w-full"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={user ? 'Add a comment...' : 'Login to comment'}
          disabled={!user}
        />
        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={!user || isAdding}
        >
          {isAdding ? 'Posting...' : 'Post'}
        </button>
      </div>
    </div>
  );
};

export default CommentSection;

import React from 'react';
import { FaArrowUp, FaArrowDown, FaCommentDots } from 'react-icons/fa';
const ReleventPostCard = () => {
    return (
    <div className='grid grid-cols-1 gap-3'>
    
 <div className="flex bg-base-200 rounded-lg shadow-md p-4 gap-4 w-full max-w-3xl mx-auto">
      {/* Votes Section */}
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <button className="hover:text-primary">
          <FaArrowUp />
        </button>
        <span className="text-sm font-semibold">47</span>
        <button className="hover:text-error">
          <FaArrowDown />
        </button>
      </div>

      {/* Main Post Content */}
      <div className="flex-1">
        {/* Author & Time */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <img
            src="https://i.pravatar.cc/150?img=3"
            alt="author"
            className="w-6 h-6 rounded-full"
          />
          <span className="text-gray-700 font-medium">yusuf_abdullah</span>
          <span>• 1 hour ago</span>
        </div>

        {/* Post Title */}
        <h3 className="font-semibold text-base text-gray-900 mb-1">
          How I built a full-stack app in 3 days!
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="badge badge-ghost badge-sm text-xs">#react</span>
          <span className="badge badge-ghost badge-sm text-xs">#mongodb</span>
          <span className="badge badge-ghost badge-sm text-xs">#node</span>
        </div>

        {/* Actions: Comments, Share, Save */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
          <div className="flex items-center gap-1">
            <FaCommentDots />
            <span>12 comments</span>
          </div>
          <button className="hover:underline">Share</button>
          <button className="hover:underline">Save</button>
        </div>
      </div>
    </div>
    {/* card 2 */}
 <div className="flex bg-base-200 rounded-lg shadow-md p-4 gap-4 w-full max-w-3xl mx-auto">
      {/* Votes Section */}
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <button className="hover:text-primary">
          <FaArrowUp />
        </button>
        <span className="text-sm font-semibold">47</span>
        <button className="hover:text-error">
          <FaArrowDown />
        </button>
      </div>

      {/* Main Post Content */}
      <div className="flex-1">
        {/* Author & Time */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <img
            src="https://i.pravatar.cc/150?img=3"
            alt="author"
            className="w-6 h-6 rounded-full"
          />
          <span className="text-gray-700 font-medium">yusuf_abdullah</span>
          <span>• 1 hour ago</span>
        </div>

        {/* Post Title */}
        <h3 className="font-semibold text-base text-gray-900 mb-1">
          How I built a full-stack app in 3 days!
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="badge badge-ghost badge-sm text-xs">#react</span>
          <span className="badge badge-ghost badge-sm text-xs">#mongodb</span>
          <span className="badge badge-ghost badge-sm text-xs">#node</span>
        </div>

        {/* Actions: Comments, Share, Save */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
          <div className="flex items-center gap-1">
            <FaCommentDots />
            <span>12 comments</span>
          </div>
          <button className="hover:underline">Share</button>
          <button className="hover:underline">Save</button>
        </div>
      </div>
    </div>



    {/* card 3 */}
 <div className="flex bg-base-200 rounded-lg shadow-md p-4 gap-4 w-full max-w-3xl mx-auto">
      {/* Votes Section */}
      <div className="flex flex-col items-center gap-1 text-gray-500">
        <button className="hover:text-primary">
          <FaArrowUp />
        </button>
        <span className="text-sm font-semibold">47</span>
        <button className="hover:text-error">
          <FaArrowDown />
        </button>
      </div>

      {/* Main Post Content */}
      <div className="flex-1">
        {/* Author & Time */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
          <img
            src="https://i.pravatar.cc/150?img=3"
            alt="author"
            className="w-6 h-6 rounded-full"
          />
          <span className="text-gray-700 font-medium">yusuf_abdullah</span>
          <span>• 1 hour ago</span>
        </div>

        {/* Post Title */}
        <h3 className="font-semibold text-base text-gray-900 mb-1">
          How I built a full-stack app in 3 days!
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="badge badge-ghost badge-sm text-xs">#react</span>
          <span className="badge badge-ghost badge-sm text-xs">#mongodb</span>
          <span className="badge badge-ghost badge-sm text-xs">#node</span>
        </div>

        {/* Actions: Comments, Share, Save */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
          <div className="flex items-center gap-1">
            <FaCommentDots />
            <span>12 comments</span>
          </div>
          <button className="hover:underline">Share</button>
          <button className="hover:underline">Save</button>
        </div>
      </div>
    </div>
    </div>
    





    //    <div className="flex bg-base-200 rounded-lg shadow-md p-4 gap-4 w-full max-w-3xl mx-auto">
    //   {/* Vote Section */}
    //   <div className="flex flex-col items-center gap-2 text-gray-500">
    //     <button className="hover:text-primary">
    //       <FaArrowUp />
    //     </button>
    //     <span className="text-sm font-semibold">{post.votes || 0}</span>
    //     <button className="hover:text-error">
    //       <FaArrowDown />
    //     </button>
    //   </div>

    //   {/* Main Content */}
    //   <div className="flex-1">
    //     {/* Author Info */}
    //     <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
    //       <img
    //         src={post.authorPhoto}
    //         alt="author"
    //         className="w-6 h-6 rounded-full"
    //       />
    //       <span className="font-medium text-gray-600">{post.authorName}</span>
    //       <span>• {post.timeAgo || '2 hours ago'}</span>
    //     </div>

    //     {/* Title */}
    //     <h3 className="font-semibold text-base text-gray-900 mb-1">
    //       {post.title}
    //     </h3>

    //     {/* Tags */}
    //     <div className="flex flex-wrap gap-2 mb-2">
    //       {post.tags.map((tag, idx) => (
    //         <span
    //           key={idx}
    //           className="badge badge-ghost badge-sm text-xs"
    //         >
    //           #{tag}
    //         </span>
    //       ))}
    //     </div>

    //     {/* Bottom Actions */}
    //     <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
    //       <div className="flex items-center gap-1">
    //         <FaCommentDots />
    //         <span>{post.comments || 0} comments</span>
    //       </div>
    //       <button className="hover:underline">Share</button>
    //       <button className="hover:underline">Save</button>
    //     </div>
    //   </div>
    // </div>
    );
};

export default ReleventPostCard;
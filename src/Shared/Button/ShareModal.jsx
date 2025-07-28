import React from 'react';
import {
  FacebookShareButton,
  FacebookIcon,
  WhatsappShareButton,
  WhatsappIcon,
  TwitterShareButton,
  TwitterIcon,
  FacebookMessengerShareButton
} from 'react-share';
import { toast } from 'react-hot-toast';
import { BsMessenger } from 'react-icons/bs';
import { TbBrandMessenger } from 'react-icons/tb';

const ShareModal = ({ postId, postTitle, onClose }) => {
  const shareUrl = `${window.location.origin}/post/${postId}`;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-80 shadow-lg relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-4 text-center">Share this Post</h2>

        <div className="flex items-center justify-around mb-4">
          <FacebookShareButton url={shareUrl} quote={`Check out this post: ${postTitle}`}>
            <FacebookIcon size={40} round />
          </FacebookShareButton>

          <FacebookMessengerShareButton url={shareUrl} quote={`Check out his post: ${postTitle}`}>

            <TbBrandMessenger size={40} round/>

          </FacebookMessengerShareButton>

          <WhatsappShareButton url={shareUrl} title={postTitle}>
            <WhatsappIcon size={40} round />
          </WhatsappShareButton>

          <TwitterShareButton url={shareUrl} title={postTitle}>
            <TwitterIcon size={40} round />
          </TwitterShareButton>
        </div>

        {/* Copy Link */}
        <button
          onClick={copyLink}
          className="btn btn-outline w-full"
        >
          Copy Link
        </button>
      </div>
    </div>
  );
};

export default ShareModal;

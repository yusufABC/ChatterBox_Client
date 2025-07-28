import React from 'react';
import { FacebookShareButton, FacebookIcon, WhatsappShareButton, WhatsappIcon } from 'react-share';

const ShareButton = ({ postId, postTitle, type = 'facebook' }) => {
  const shareUrl = `${window.location.origin}/post/${postId}`;

  return (
    <div className="flex items-center gap-2">
      {type === 'facebook' && (
        <FacebookShareButton url={shareUrl} quote={postTitle}>
          <FacebookIcon size={24} round />
        </FacebookShareButton>
      )}

      {type === 'whatsapp' && (
        <WhatsappShareButton url={shareUrl} title={postTitle}>
          <WhatsappIcon size={24} round />
        </WhatsappShareButton>
      )}
    </div>
  );
};

export default ShareButton;

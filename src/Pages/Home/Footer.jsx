import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import icon from '../../assets/icon.png'
const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Posts', href: '/posts' },
    { label: 'Add Post', href: '/add-post' },
    { label: 'Membership', href: '/membership' },
  ];

  const popularTags = ['javascript', 'react', 'nodejs', 'mongodb', 'fullStack', 'ai', 'tailwind'];

  return (
    <footer className="bg-secondary text-gray-400 pt-10 pb-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div>
            <div className='flex items-center gap-3'>

            <img src={icon} alt="" />
          <h3 className="text-xl font-bold mb-3">ChatterBox</h3>
            </div>
          <p className="text-gray-400 text-sm">
            ChatterBox is a community forum where developers share knowledge, ask questions, and engage in meaningful discussions. Join us and contribute your expertise!
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="#" className="hover:text-white"><FaFacebook /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaLinkedin /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Tags */}
        <div>
          <h3 className="text-xl font-bold mb-3">Popular Tags</h3>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag, idx) => (
              <span key={idx} className="bg-red-600 px-2 py-1 rounded text-sm text-white cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-3">Contact Us</h3>
          <div className="flex items-center gap-2 mb-2">
            <FaEnvelope /> <span>support@chatterbox.com</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <FaPhone /> <span>+1 (555) 123-4567</span>
          </div>
          <p className="text-gray-400 text-sm mt-2">
            &copy; {new Date().getFullYear()} ChatterBox. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

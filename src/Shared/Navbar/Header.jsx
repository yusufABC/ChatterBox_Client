import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import UseAuth from "../../Hooks/UseAuth";
import { FaTachometerAlt, FaUser, FaCrown, FaGem, FaStar } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import AnnouncementIcon from "../../Pages/All Announcements/AnnouncementIcon";
import logo1 from "../../assets/logo1.jpg";
import icon from '../../assets/icon.png';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, handleSignOut } = UseAuth();
  const navigate = useNavigate();

  console.log(user)
  // Render membership badge
  const renderMembershipBadge = () => {
    if (!user?.membership) return null;

    switch (user.membership) {
      case "gold":
        return (
          <span className="flex items-center gap-1 bg-yellow-500 text-white px-2 py-1 rounded">
            <FaCrown /> Gold
          </span>
        );
      case "Platinum":
        return (
          <span className="flex items-center gap-1 bg-purple-600 text-white px-2 py-1 rounded">
            <FaGem /> Platinum
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 bg-gray-300 text-gray-700 px-2 py-1 rounded">
            <FaStar /> Basic
          </span>
        );
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-background shadow backdrop-blur-xl dark:bg-gray-800 font-poppins">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left: Logo */}
        <div className="flex gap-5">
          <img src={icon} alt='icon'/>
          <Link to="/" className="flex items-center">
            <img src={logo1} alt="logo" className="w-[100px] h-auto" />
          </Link>
        </div>

        {/* Center: Nav Links */}
        <div
          className={`absolute top-full left-0 w-full px-6 py-4 transition-all duration-300 ease-in-out 
             dark:bg-gray-800 shadow-md 
            lg:static lg:flex lg:w-auto lg:p-0 lg:shadow-none
            ${isMenuOpen 
              ? "translate-y-0 opacity-100" 
              : "opacity-0 -translate-y-5 pointer-events-none lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto"
            }`}
        >
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-6 text-center">
            <NavLink to="/" className={({ isActive }) => `px-4 ${isActive ? "text-primary" : "text-black dark:text-gray-200"}`}>Home</NavLink>
            <NavLink to="/MemberShip" className={({ isActive }) => `px-4 ${isActive ? "text-primary" : "text-black dark:text-gray-200"}`}>Membership</NavLink>
            <NavLink to="/Announcements" className={({ isActive }) => `px-4 flex items-center gap-2 ${isActive ? "text-primary" : "text-black dark:text-gray-200"}`}>
              <span>Announcement</span>
              <AnnouncementIcon />
            </NavLink>
          </div>
        </div>

        {/* Right: Profile / Login */}
        <div className="flex items-center gap-4">
          {/* Login button */}
          {!user && (
            <button onClick={() => navigate("/login")} className="px-4 py-2 bg-gray-300 rounded-2xl|text-gray-600 dark:text-gray-200 hover:text-gray-700 dark:hover:text-gray-400">
              Join us
            </button>
          )}

          {/* Membership Badge */}
          {user && (
            <div>
              {renderMembershipBadge()}
            </div>
          )}

          {/* Profile Dropdown */}
          {user && (
            <div className="relative">
              <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img src={user?.photoURL || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} alt="User Avatar" />
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-base-200 rounded-lg shadow-xl z-50 py-2">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-300">
                    <FaUser className="text-gray-500" />
                    <p className="text-sm font-medium text-gray-800">{user?.displayName || "Unknown"}</p>
                  </div>

                  <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-base-300">
                    <FaTachometerAlt className="text-gray-500" /> Dashboard
                  </Link>

                  <Link to="/MyProfile" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-base-300">
                    <FaTachometerAlt className="text-gray-500" /> My Profile
                  </Link>

                  <button onClick={handleSignOut} className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-base-300">
                    <FiLogOut className="text-red-500" /> Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Hamburger button (mobile only) */}
          <button className="lg:hidden text-gray-800 dark:text-white ml-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}

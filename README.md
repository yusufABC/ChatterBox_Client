Chatterbox

Live URL
Chatterbox Live Demo https://chatter-board-7fabb.firebaseapp.com/


A modern social forum platform for creating, sharing, and engaging with posts.

🎯 Purpose

ChatterBox is a social forum platform designed to foster engagement by allowing users to create posts, interact via comments and votes, and share content. It features tag-based search, membership subscriptions, and robust admin tools for community moderation. The platform emphasizes scalability, security, and seamless user experience.

✨ Key Features
🔑 Authentication & Membership

Secure JWT-based authentication with react-hook-form

Social login support (e.g., Google)

Badges:

Bronze → New user

Gold → Membership (unlimited posts)

🏠 Home Page

Dynamic Navbar with logo, membership, notifications, login/register or user profile dropdown

Banner with Search: Tag-based backend search, results displayed dynamically

Tags Section: Tag-based filtering from MongoDB

Announcements: Shown when available, with notification count

Posts Section:

5 posts per page with pagination

Sort by newest or popularity (Upvotes - Downvotes)

Post cards with author, tags, votes, comments count

📄 Post Details (/post/:id)

Author details, title, description, tags, timestamp

Upvote/Downvote buttons with live counts

Comment section (multi-comment support)

Social sharing via react-share (Facebook, WhatsApp, etc.)

👤 User Dashboard (Private)

My Profile: User info, badges, 3 recent posts

Add Post: Create posts (limit 5 for non-members; upgrade for unlimited)

My Posts: Manage posts (votes, delete, visibility toggle, comment redirection)

Comments Management: Truncated text with modal, feedback dropdown, report button

🛠️ Admin Dashboard (Private)

Manage Users: Promote to admin, view subscription status, search by username

Announcements: Create/manage announcements

Reported Comments/Activities: Review & act (delete, warn, ban, dismiss) with pagination

Admin Profile: Site stats (posts, comments, users) + pie chart (via Recharts), tag management

🛠️ Tech Stack

Frontend:

React, React Router, React Hook Form, React-Share, React-Select, Recharts

Tailwind CSS (UI), Axios (with interceptor)

Backend:

Node.js, Express.js, MongoDB, Mongoose

JWT (jsonwebtoken), CORS, Dotenv

Firebase/alternative (for social login)

# Clone the repo
git clone https://github.com/your-username/chatterbox.git
cd chatterbox

# Install dependencies
npm install

# Setup environment
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

# Run dev server
npm run dev

📊 Roles & Permissions

| Role   | Permissions                                                |
| ------ | ---------------------------------------------------------- |
| User   | Up to 5 posts, comment, vote, share, report                |
| Member | Unlimited posts, Gold badge, all user features             |
| Admin  | Manage users, tags, announcements, reports, view analytics |




📌 Highlights

✔️ Secure JWT authentication with role-based access
✔️ Membership & badge system to encourage engagement
✔️ Pagination, sorting, and search powered by backend
✔️ Admin dashboard with analytics & moderation tools
✔️ Modern responsive UI with Tailwind CSS
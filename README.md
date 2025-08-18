Chatterbox

Live URL
Chatterbox Live Demo https://chatter-board-7fabb.firebaseapp.com/


Purpose
Chatterbox is a social forum platform designed to foster user engagement through creating, sharing, and interacting with posts. It supports tag-based post searches, user authentication with social login, membership subscriptions for enhanced privileges, and robust admin tools for community moderation. The platform aims to provide a seamless, interactive experience with features like voting, commenting, sharing, and announcement management, built with scalability and modern web technologies in mind.

Key Features
Dynamic Navigation Bar: Displays logo, website name ("Chatterbox"), Home, Membership, Notification icon, and Join Us (login/register) button when not logged in. For logged-in users, shows profile picture with a dropdown (Username, Dashboard, Logout).
Authentication: Secure login/registration with react-hook-form and JWT, including at least one social login (e.g., Google). New users receive a Bronze badge.
Home Page:
Banner with Search: Tag-based search bar with backend implementation; results displayed below with responsive card layouts.
Tags Section: Lists all tags for post filtering, stored in MongoDB.
Announcements: Visible only when announcements exist; notification icon shows count.
Posts: Displays posts (5 per page) with pagination, sorted newest to oldest by default or by popularity (Upvotes - Downvotes). Each post shows author image, title, tags, time, comments count, and vote count.


Post Details Page (/post/:id): Shows post details, upvote/downvote icons, comment button, and share button (via react-share for platforms like Facebook). Dynamic share URL: /post/:id. Comments section for logged-in users; multiple comments allowed.
Membership Page (Private Route): Payment page for subscription (unlocks Gold badge and unlimited posts; non-members limited to 5 posts).
User Dashboard (Private Route):
My Profile: Displays name, image, email, badges (Bronze/Gold), and 3 recent posts.
Add Post: Form with fields (Author Image, Name, Email, Post Title, Description, Tag via dropdown, Upvote/Downvote default 0). Non-members exceeding 5 posts see "Become a Member" redirect.
My Posts: Table of user posts with Title, Votes, Comment Button (links to /comments/:postId), Delete Button.
Comments Page: Table with commenter email, comment (truncated to 20 chars with "Read More" modal), feedback dropdown (e.g., "Helpful", "Off-Topic", "Spam"), and Report button (activates post-feedback).


Admin Dashboard (Private Route):
Manage Users: Table with user details, Make Admin button, and server-side username search.
Make Announcement: Form to create announcements, displayed on Home page.
Reported Comments/Activities: Table of reported comments with admin actions (delete, warn, ban, dismiss). Pagination (10 per page).
Admin Profile: Shows admin details, site stats (posts, comments, users) in a pie chart, and a form to add tags.


Additional Features:
Backend-driven tag search and pagination across tables.
Optional: Advanced voting (no simultaneous upvote/downvote), About Me section, post visibility toggle, popular searches in banner.
JWT for secure authentication; Axios interceptor for API calls.



NPM Packages Used

Frontend:
react: Core React library for building UI.
react-router-dom: For client-side routing.
react-hook-form: Form handling for login/register.
react-share: Social media sharing (e.g., Facebook).
react-select: (Optional) Dropdown for tag selection in Add Post.
react-awesome-button: (Optional) Stylized buttons.
recharts: Pie chart for Admin Profile stats.
axios: API requests with optional interceptor.
tailwindcss or bootstrap: Styling framework for responsive design.


Backend:
express: Node.js framework for API.
mongoose: MongoDB object modeling.
jsonwebtoken: JWT for authentication.
cors: Cross-origin resource sharing.
dotenv: Environment variable management.
firebase or equivalent: For social login (e.g., Google).



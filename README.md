# ForumHub - Community Discussion Platform

Welcome to **ForumHub**, a feature-rich MERN stack web application designed to facilitate community discussions through posts, comments, voting, and social interaction.

---

## ✨ Features Overview

### ✅ User-Facing Features:

* **Authentication**

  * Join Us/Login & Register pages with `react-hook-form`
  * Social login (e.g., Google)
  * JWT-based auth

* **Navigation & UI**

  * Responsive navbar with conditional rendering
  * Profile dropdown with Dashboard, Logout, etc.

* **Home Page**

  * Banner section with tag-based search (backend implemented)
  * Dynamic announcements (only visible when available)
  * All tags display for easy filtering
  * Posts list with pagination (5 per page)
  * Sort by Popularity (upvotes - downvotes)

* **PostCard View**

  * Shows author info, tags, title, timestamp, votes, and comment count
  * Interactive buttons for voting, commenting, and sharing (via `react-share`)

* **Post Details Page**

  * Full post info with comment section (login required to comment/vote/share)

* **Membership Page**

  * Payment feature to unlock Gold Badge and post limits (N amount)

* **Dashboard (Private Route)**

  * `My Profile`: Name, email, badges (Bronze/Gold), About Me (optional), and 3 latest posts
  * `Add Post`: Limit 5 posts unless Gold Member (React-select used for tag selection)
  * `My Posts`: View, delete, and manage visibility; comment button redirects to comment moderation

* **Comments Management**

  * View comments on a post in tabular view
  * Report system with dropdown feedback
  * Read more modal for long comments

### 📁 Admin Dashboard:

* **Admin Profile**

  * Basic info + pie chart (total users, posts, comments)

* **Manage Users**

  * Table view with pagination (10 per page), search by username, make admin

* **Make Announcement**

  * Title, description form
  * Shows on homepage with count on bell icon

* **Reported Activities**

  * Table of all reports made by users
  * Actions for admins (e.g., delete, ignore, ban user, warn)

* **Tag Management**

  * Add new tags to be used across post creation

---

## 🚀 Technologies Used

* **Frontend**

  * React.js, Tailwind CSS
  * React Router, Axios
  * `react-hook-form`, `react-share`, `react-icons`, `react-awesome-button`, `react-select`

* **Backend**

  * Node.js, Express.js
  * MongoDB (Mongoose)
  * JWT for Auth

---

## 🔍 Notable Implementations

* Vote popularity sorting using MongoDB aggregation:

  ```js
  db.collection.aggregate([
    {
      $addFields: {
        voteDifference: { $subtract: ["$upVote", "$downVote"] }
      }
    },
    {
      $sort: { voteDifference: -1 }
    }
  ])
  ```

* Server-side pagination for both posts and users

* Role-based access for Admin/User

* Fully functional comment reporting workflow

* Responsive UI with clean, minimal design

---

## ❓ Incomplete / In-progress Features

*

---

## 🚪 Environment Variables

Create a `.env` file with:

```env
VITE_API_BASE_URL=your_api_endpoint
VITE_JWT_SECRET=your_jwt_secret
```

---

## 🛎️ Deployment

Can be deployed on platforms like:

* Frontend: Vercel / Netlify
* Backend: Render / Railway / Cyclic

---

## 🚀 Getting Started

1. Clone the repo
2. Run `npm install` in both `client` and `server`
3. Set up MongoDB collections:

   * `posts`, `users`, `comments`, `announcements`, `reports`, `tags`
4. Start client and server:

   ```bash
   cd server && npm run dev
   cd client && npm run dev
   ```

---

## 🎉 Badges Logic

* Bronze: Automatically assigned at registration
* Gold: Assigned after successful membership payment

---

## 📅 Timeline / Development Status

* Core features: ✅ Done
* Optional features: ⏳ Partial / Planned
* Admin panel: ✅ Implemented with functional moderation tools

---

## 📄 License

This project is built for assignment/demo purposes and not licensed for commercial use. Modify freely for learning and evaluation.

---

**Made with ❤ by \[Your Name Here]**

Yusuf Abdullah

Github :[https://github.com/yusufABC/](https://github.com/yusufABC/)

import React from "react";

// Static dummy announcements (you'll replace with backend data later)
const announcements = [
  {
    id: 1,
    authorName: "Yusuf Abdullah",
    authorImage: "https://i.pravatar.cc/150?img=3",
    title: "🚀 New Version Released!",
    description: "We’re excited to announce a new major release with performance improvements and new features.",
    time: "2 hours ago",
  },
  {
    id: 2,
    authorName: "Admin",
    authorImage: "https://i.pravatar.cc/150?img=5",
    title: "⚙️ Scheduled Maintenance",
    description: "We’ll be performing server maintenance on Friday at 2 AM UTC. Expect some downtime.",
    time: "1 day ago",
  },
];

const Announcements = () => {
  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-6">📢 Announcements</h1>

      {announcements.length === 0 ? (
        <p className="text-center text-gray-500">No announcements yet.</p>
      ) : (
        <div className="space-y-4">
          {announcements.map((a) => (
            <div key={a.id} className="bg-base-200 p-4 rounded-lg shadow hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <img
                  src={a.authorImage}
                  alt={a.authorName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold">{a.title}</h2>
                    <span className="text-xs text-gray-400">{a.time}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    {a.description.length > 100
                      ? a.description.slice(0, 100) + "..."
                      : a.description}
                  </p>
                  <div>
                    <button className="btn btn-sm btn-outline">View More</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;

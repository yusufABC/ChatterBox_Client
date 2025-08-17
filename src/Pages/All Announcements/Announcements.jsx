import React, { useState } from "react";
import { useQuery } from '@tanstack/react-query'
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { IoIosNotificationsOutline } from "react-icons/io";
// Static dummy announcements (you'll replace with backend data later)
// const announcements = [
//   {
//     id: 1,
//     authorName: "Yusuf Abdullah",
//     authorImage: "https://i.pravatar.cc/150?img=3",
//     title: "🚀 New Version Released!",
//     description: "We’re excited to announce a new major release with performance improvements and new features.",
//     time: "2 hours ago",
//   },
//   {
//     id: 2,
//     authorName: "Admin",
//     authorImage: "https://i.pravatar.cc/150?img=5",
//     title: "⚙️ Scheduled Maintenance",
//     description: "We’ll be performing server maintenance on Friday at 2 AM UTC. Expect some downtime.",
//     time: "1 day ago",
//   },
// ];

const Announcements = () => {
  const [selectedAnnouncement, setSelectedAnnouncement]=useState()
  const axiosSecure=useAxiosSecure()
  const { isPending, data:announcements}=useQuery({
    queryKey:['announcements'],
    queryFn:async ()=>{
      const res= await axiosSecure.get('/announcements')
        return res.data
    }
  })



  if (isPending){
    return <div className="flex justify-center items-center h-screen">
    <span className="loading loading-spinner loading-xl"></span>
    <span className="loading loading-spinner loading-xl"></span>
    <span className="loading loading-spinner loading-xl"></span>
    <span className="loading loading-spinner loading-xl"></span>
    </div>
  }
  console.log(announcements)

  const openModal=(announcement)=>setSelectedAnnouncement(announcement)
  const closeModal=()=>setSelectedAnnouncement(null)
  return (
    <div className="max-w-5xl mx-auto mt-10 px-4 bg-gray-50 rounded-2xl p-5">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3"><IoIosNotificationsOutline color="#f52100" /> Announcements</h1>

      {announcements?.length === 0 ? (
        <p className="text-center text-gray-500">No announcements yet.</p>
      ) : (
        <div className="space-y-4">
          {announcements?.map((a) => (
            <div key={a._id} className="bg-base-200 p-4 rounded-lg shadow hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <img
                  src={a.authorImage}
                  alt={a.authorName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold">{a.title}</h2>
                    {/* <span className="text-xs text-gray-400">{a.time}</span> */}
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    {a.description.length > 100
                      ? a.description.slice(0, 100) + "..."
                      : a.description}
                  </p>
                  <div>
                    <button   onClick={() => openModal(a)} className="btn btn-sm btn-outline">View More</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* modal  */}
       {selectedAnnouncement && (
        <div className="fixed inset-0 backdrop-blur-xs bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-base-100 rounded-lg p-6 max-w-lg w-full relative shadow-lg">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
              onClick={closeModal}
            >
              ✖
            </button>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={selectedAnnouncement.authorImage}
                alt={selectedAnnouncement.authorName}
                className="w-12 h-12 rounded-full"
              />
              <h3 className="font-bold">{selectedAnnouncement.authorName}</h3>
            </div>
            <h2 className="text-xl font-semibold mb-2">
              {selectedAnnouncement.title}
            </h2>
            <p className="text-gray-700">{selectedAnnouncement.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Announcements;

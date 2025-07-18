import React, { useState } from "react";

const MakeAnnouncement = () => {
  const [announcement, setAnnouncement] = useState({
    authorImage: "",
    authorName: "",
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAnnouncement((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Announcement Submitted:", announcement);
    // Future: send to backend here
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">📢 Make Announcement</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-base-200 p-6 rounded-lg shadow space-y-5"
      >
        {/* Author Image */}
        <div className="form-control">
          <label className="label font-semibold">Author Image URL</label>
          <input
            type="url"
            name="authorImage"
            value={announcement.authorImage}
            onChange={handleChange}
            placeholder="https://example.com/avatar.png"
            className="input input-bordered w-full"
          />
        </div>

        {/* Author Name */}
        <div className="form-control">
          <label className="label font-semibold">Author Name</label>
          <input
            type="text"
            name="authorName"
            value={announcement.authorName}
            onChange={handleChange}
            placeholder="John Doe"
            className="input input-bordered w-full"
          />
        </div>

        {/* Title */}
        <div className="form-control">
          <label className="label font-semibold">Title</label>
          <input
            type="text"
            name="title"
            value={announcement.title}
            onChange={handleChange}
            placeholder="Site maintenance announcement..."
            className="input input-bordered w-full"
          />
        </div>

        {/* Description */}
        <div className="form-control">
          <label className="label font-semibold">Description</label>
          <textarea
            name="description"
            value={announcement.description}
            onChange={handleChange}
            placeholder="Details about the announcement..."
            className="textarea textarea-bordered w-full h-32 resize-none"
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button type="submit" className="btn btn-primary px-8">
            Publish
          </button>
        </div>
      </form>
    </div>
  );
};

export default MakeAnnouncement;

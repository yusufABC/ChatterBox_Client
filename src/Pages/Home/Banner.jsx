import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'

const Banner = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      onSearch(searchTerm)
    }
  }

  return (
    <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 py-20 px-4 text-center text-white">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ChatterBoard</h1>
        <p className="text-lg mb-8">
          Discover posts by topic. Use the search bar below to find discussions by tags.
        </p>

        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center bg-white rounded-full shadow-lg overflow-hidden max-w-xl mx-auto"
        >
          <input
            type="text"
            className="flex-1 py-3 px-5 text-gray-700 outline-none"
            placeholder="Search by tag, e.g. JavaScript, React..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-r-full transition-all"
          >
            <FaSearch />
          </button>
        </form>
      </div>
    </div>
  )
}

export default Banner

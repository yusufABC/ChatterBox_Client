import React, { useState } from 'react'
import ReleventPost from '../../Components/Relevent post/ReleventPost'
import { FaSearch } from 'react-icons/fa'
import BrowseByTag from '../../Components/Browse by tags/BrowseByTag'
import Footer from './Footer'

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/posts/search?tag=${searchTerm}`)
      const data = await res.json()
      setSearchResults(data)
    } catch (error) {
      console.error('Error fetching search results:', error)
    }
  }

  return (
    <div>
      {/* Banner with Search Bar */}
      <div className="relative bg-gradient-to-b from-red-600 lg:min-h-[70vh]  to-red-50 py-20 px-4 text-center text-white">
        <div className="max-w-2xl mt-10 mx-auto">
          <h1 className="text-4xl font-bold mb-4">Welcome to ChatterBoard</h1>
          <p className="text-lg mb-8">
            Search discussions by tag and explore relevant posts!
          </p>

          <form
            onSubmit={handleSearch}
            className="flex items-center bg-white rounded-full shadow-lg overflow-hidden max-w-xl mx-auto"
          >
            <input
              type="text"
              className="flex-1 py-3 px-5 text-gray-700 outline-none"
              placeholder="Search by tag (e.g., React, Node.js)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-r-full transition-all"
            >
              <FaSearch />
            </button>
          </form>
        </div>
      </div>

      <BrowseByTag/>

      {/* Display Results or Default Posts */}
      <div className="max-w-6xl mx-auto px-4 mt-10">
        {searchResults.length > 0 ? (
          <ReleventPost posts={searchResults} />
        ) : (
          <ReleventPost />
        )}
      </div>
      <Footer/>
    </div>
  )
}

export default Home

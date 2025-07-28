import React from 'react'
import { FaCrown } from 'react-icons/fa'

const MemberShip = () => {
  return (
    <div className="max-w-xl mx-auto mt-16 p-8 bg-white shadow-2xl rounded-3xl border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Upgrade to Gold Membership</h1>
        <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-4 py-1 rounded-full text-sm font-medium shadow-md">
          <FaCrown className="text-white" />
          Gold Badge
        </div>
      </div>

      {/* Price & Info */}
      <div className="mb-6">
        <p className="text-lg text-gray-600">
          Pay <span className="font-semibold text-black">৳500 / $5</span> to unlock premium access and join the elite.
        </p>
        <ul className="list-disc pl-6 mt-4 text-gray-700 text-sm space-y-1">
          <li>Post more than 5 times</li>
          <li>Get a verified Gold Badge on your profile</li>
          <li>Access exclusive content and early features</li>
          <li>Priority support from the team</li>
        </ul>
      </div>

      {/* Fake Card Area */}
      <div className="mb-6">
        <label className="block mb-2 text-sm font-medium text-gray-700">Card Details (for display only)</label>
        <div className="p-4 border border-gray-300 rounded-xl shadow-sm bg-gray-50">
          <div className="h-6 bg-gray-200 rounded mb-2 w-1/2"></div>
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
        </div>
      </div>

      {/* Pay Button */}
      <button
        disabled
        className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-xl transition-all shadow-md cursor-not-allowed"
      >
        Pay Now (Disabled in Static Mode)
      </button>

      {/* Footer */}
      <p className="text-xs text-center text-gray-500 mt-4">
        Note: Payment is not functional yet. Integration with Stripe coming soon.
      </p>
    </div>
  )
}

export default MemberShip

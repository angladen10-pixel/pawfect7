import React from 'react'

function Products() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 border rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold mb-2">FitBark Dog Activity Tracker</h3>
          <p className="mb-4">Monitor your dog's health, sleep, and activity.</p>
          <a href="YOUR_FITBARK_AFFILIATE_LINK" target="_blank" rel="noopener noreferrer" className="bg-pink-500 text-white px-4 py-2 rounded-lg">
            Buy FitBark
          </a>
        </div>
        <div className="p-6 border rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold mb-2">GPS Dog Tracker</h3>
          <p className="mb-4">Track your pet’s location in real-time with ease.</p>
          <a href="YOUR_GPS_TRACKER_AFFILIATE_LINK" target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-white px-4 py-2 rounded-lg">
            Buy GPS Tracker
          </a>
        </div>
      </div>
    </section>
  )
}

export default Products

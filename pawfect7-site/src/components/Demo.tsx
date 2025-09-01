import React from 'react'

function Demo() {
  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Product Demo</h2>
      <iframe
        className="w-full h-96 rounded-xl shadow-lg"
        src="https://www.youtube.com/embed/DEMO_VIDEO_ID"
        title="Product Demo"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </section>
  )
}

export default Demo

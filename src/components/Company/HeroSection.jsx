import React from 'react'

const HeroSection = () => {
  return (
      <section className="bg-[#f9fafb] py-16 px-4 text-center">
      {/* Tag label */}
        <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-6">
          Company
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
          Our company provide a best <br />
          horizon tech solutions
        </h1>

        {/* description */}
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Experience the transformative power of innovation and seamless solutions with dynamics. 
          Our journey doesn't end with the delivery of a solution.
        </p>
    </section>
  )
}

export default HeroSection
import React from 'react';

const PortfolioHeroSection = () => {
  return (
    <section className="bg-gradient-to-b from-[#f9fbff] to-white text-center py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <button className="bg-blue-100 text-blue-600 font-medium px-4 py-2 rounded-full mb-6 shadow-sm hover:bg-blue-200 transition">
          Our Projects
        </button>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          We are doing world class projects <br /> in your way
        </h1>
        <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
          Our projects are born from a passion for innovation that knows no bounds.
          We see challenges as opportunities to push the envelope and explore new frontiers.
        </p>
      </div>
    </section>
  );
};

export default PortfolioHeroSection;
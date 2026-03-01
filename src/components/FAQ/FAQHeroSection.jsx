import React from 'react';

const FAQHeroSection = () => {
  return (
    <div className="bg-[#f8fafe] py-16 px-4 text-center">
      <div className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full uppercase mb-4">
        FAQ
      </div>

      <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight delay-90 duration-90 transform hover:scale-120">
        Our expert team give answers to <br />
        your common questions
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
        Welcome to our FAQs section, where we address the most common questions
        and queries our clients and visitors often have.
      </p>
    </div>
  );
};

export default FAQHeroSection;

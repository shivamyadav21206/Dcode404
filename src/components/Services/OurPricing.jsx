import React from "react";

const OurPricing = () => {
  return (
    <div className="relative bg-[#f5f9ff] rounded-2xl lg:mx-16 px-16 py-12 md:px-10 md:py-16 overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      {/* Background Image */}
      <img
        src="/assets/images/aditya/bg-shape-10.svg"
        alt="Background Shape"
        className="absolute right-0 bottom-0 w-full md:w-[50%]  pointer-events-none select-none"
      />

      {/* Left Content */}
      <div className="relative z-10 max-w-xl">
        <p className="text-blue-600 font-semibold uppercase tracking-[0.3em] text-sm mb-3">
          Our Pricing
        </p>

        <h1 className="text-3xl md:text-5xl font-extrabold text-[#1e1e1e] mb-4">
          Our affordable pricing plans
        </h1>

        <p className="text-base text-[#333] font-normal">
          we believe in transparency as the foundation of trust with our clients.
        </p>
      </div>

      {/* Right Button */}
      <div className="relative z-10 self-start md:self-center">
         <a
                href="/plans"
                className="mt-2 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full transition duration-200"
              >
                Our Plans
              </a>
      </div>
    </div>
  );
};

export default OurPricing;
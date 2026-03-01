import React from "react";
<img src="/assets/Service/about-Service-3.png" alt="Service" />

import { GoCheckCircleFill } from "react-icons/go";

const Service = () => {
  const img1 = [array2];
  return (
    <section className="bg-black text-white py-20 mt-15 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        
        <div>
          <img
            src={array2} 
            alt="Team meeting"
            className="rounded-xl w-full object-cover"
          />
        </div>

        
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Why our services are <br /> better than others?
          </h2>
          <p className="text-gray-400 mb-12 text-md font-serif ">
           We don't believe in a one-size-fit-all approach. Our services are carefully customized to suit your specific need, ensuring you to achieve your goals.
          </p>
          <p className="text-gray-400 mb-10 text-md font-serif ">
            We believe in delivering value that extends your beyond the
            immediate project. Our services are designed to provide a long-term
            benefits.
          </p>

          <div className="flex gap-20 flex-wrap text-sm">
            <div className="flex items-center gap-2">
              <GoCheckCircleFill className="text-blue-600 w-5 h-5" />
              <span>PPD Development</span>
            </div>
            <div className="flex items-center gap-2">
              <GoCheckCircleFill className="text-blue-600 w-5 h-5" />
              <span>Quick Response</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;


import React from 'react';
import array1 from '../../../public/assets/OurCompany/hero-company-about.jpg';
import { GoCheckCircleFill } from 'react-icons/go';
import { Link } from 'react-router-dom';

const OurCompany = () => {
  const Img = [array1];
  return (
    <div className="bg-white pt-5 px-4 sm:px-6 md:px-20 mb-24 mx-auto">
      <section className="bg-blue-50 p-6 sm:p-10 md:p-14 mb-12 rounded-2xl">
      
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex-1">
            <h5 className="text-sm text-blue-800 uppercase tracking-widest font-semibold">Our Company</h5>
            <h2 className="text-2xl font-bold md:text-4xl mt-2 mb-2">Why our company is too popular?</h2>
            <p className="text-gray-600 text-base mt-3">Contact us today to begin your journey!</p>
          </div>

          <Link 
          to="/contact" 
          className="w-full text-center justify-center sm:w-auto px-5 py-3 h-[50px] bg-blue-700 text-white rounded-full hover:bg-black cursor-pointer transition">
            Contact Us
          </Link>
        </div>

      
        <div className="mt-10">
          <img src={array1} alt="Our Company" className="w-full h-auto rounded-xl" />
        </div>

      
        <div className="max-w-5xl mx-auto mt-10 text-gray-700 text-md leading-relaxed">
          <p className="font-serif">
            Our team is a collective force of top talents, pros, experts, and visionaries from diverse fields. With a passion
            for excellence, our professionals bring a wealth of experience and knowledge to every project. At Slack, we are
            committed to delivering nothing short of excellence. From concept to implementation, we maintain the highest
            standards of quality and craftsmanship, leaving no room for compromise.
          </p>
          <hr className="border-t text-gray-300 mt-9" />
        </div>

        {/* Checkpoints */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-800 font-medium mt-8">
          <div className="flex items-center  justify-center  gap-2">
            <GoCheckCircleFill className="text-blue-600  text-lg" />
            Managed Services and Products
          </div>
          <div className="flex items-center  justify-center  gap-2">
            <GoCheckCircleFill className="text-blue-600 text-lg" />
            Flexibility and Adaptability
          </div>
          <div className="flex items-center   justify-center gap-2">
            <GoCheckCircleFill className="text-blue-600 text-lg" />
            Competitive Advantage
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurCompany;

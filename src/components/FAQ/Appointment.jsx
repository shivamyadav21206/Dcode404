import React from 'react';
import { href } from 'react-router';
import { useNavigate } from 'react-router-dom'

const Appointment = () => {
  const navigate = useNavigate(); 
  const handleButtonClick = () => {
   
    navigate('/AppointmentBook');
    
  };

  return (
    <div className="flex items-center justify-between bg-black text-white p-6 rounded-xl shadow-lg w-full max-w-5xl mx-auto mt-10">
      {/* Left Section */}
      <div>
        <div className="flex mb-4">
          <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white -ml-2 first:ml-0" />
          <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white -ml-2" />
          <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white -ml-2" />
          <img src="https://randomuser.me/api/portraits/women/4.jpg" alt="user" className="w-10 h-10 rounded-full border-2 border-white -ml-2" />
        </div>
        <h2 className="text-xl font-bold">Build your project with us, Make it world class</h2>
        <p className="text-gray-400 mt-2">Our projects are born from a passion for innovation that knows no bounds.</p>
      </div>

      {/* Right Section */}
      <div className="relative">
        <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-gray-800 to-black opacity-30 pointer-events-none rounded-xl"></div>
        <button
          onClick={handleButtonClick}
          className="relative z-10 bg-blue-500 hover:bg-white text-black font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-md"
        >
          Book an appointment now
        </button>
      </div>
    </div>
  );
};

export default Appointment;
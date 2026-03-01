
import React from 'react'
import logo from "/logo.png"
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaRegEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

      const Footer = () => {
  return (
    <footer className="bg-black text-white pt-10">
      {/* Main container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          {/* Logo + Social Media */}
          <div className="flex flex-col items-start">
            <a href="/">
              <img src={logo} alt="Logo" className="w-[200px] h-auto mb-4" />
            </a>
            <div className="pt-6">
              <h2 className="font-semibold text-lg text-blue-500 mb-3">Social Media</h2>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/in/d-code-it-services-861a5b359/" target="_blank"><FaLinkedin className="text-white text-2xl hover:text-blue-300" /></a>
                <a href="https://x.com/" target="_blank"><FaXTwitter className="text-white text-2xl hover:text-blue-300" /></a>
                <a href="https://www.facebook.com/" target="_blank"><FaFacebook className="text-white text-2xl hover:text-blue-300" /></a>
                <a href="https://www.instagram.com/d_code_404/?hl=en" target="_blank"><FaInstagram className="text-white text-2xl hover:text-blue-300" /></a>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h2 className="font-semibold text-lg text-blue-500 mb-2">Contacts</h2>
            <div className="flex items-start gap-3">
              <FaPhoneAlt className="text-blue-400 text-xl mt-1" />
              <a href="tel:+919307874563" className="text-blue-100 hover:text-white transition">
                +91 9307874563
              </a>
            </div>
            <div className="flex items-start gap-3">
              <FaRegEnvelope className="text-blue-400 text-xl mt-1" />
              <a href="mailto:dcode404.itservices@gmail.com" className="text-blue-100 hover:text-white transition">
                dcode404.itservices@gmail.com
              </a>
            </div>
            <div className="flex items-start gap-3">
              <FaLocationDot className="text-blue-400 text-xl mt-1" />
              <div className="text-white">
                <p>1. Mabbi, Darbhanga, Bihar, India, Pin-846005</p>
                <p className="mt-1">2. Vijay Nagar Square, Indore, MP, India, Pin-452010</p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="md:pl-10">
            <h2 className="font-semibold text-lg text-blue-500 mb-2 ">Services</h2>
            <ul className="space-y-2 text-white">
              {/*<li className="hover:text-blue-200 cursor-pointer">MI DL Development</li> */}
              <li className="hover:text-blue-200 cursor-pointer">App Development</li>
              <li className="hover:text-blue-200 cursor-pointer">AI ML Development</li>
              <li className="hover:text-blue-200 cursor-pointer">Desktop Development</li>
              <li className="hover:text-blue-200 cursor-pointer">Data Science and Cloud Computing Development</li>
              <li className="hover:text-blue-200 cursor-pointer">Software Development</li>
              <li className="hover:text-blue-200 cursor-pointer">IT Support</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="w-full border-t border-gray-700 mt-8">
        <p className="text-sm text-white py-4 px-4 text-left sm:text-center max-w-7xl mx-auto">
          © DCODE404 2025 - All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;

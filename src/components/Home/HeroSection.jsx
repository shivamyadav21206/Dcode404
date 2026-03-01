import React from "react";
import { FaStar } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate(); 

  const heading = "Website & Software Development";
  const subHeading = "we also provide";

  const servicesToType = [
    "AI ML Development",
    "Digital Marketing",
    "UI/UX Design",
    "Web Development",
    "IT Support",
    "App Development",
  ];

  const description = [
    "We Build market leading digital products with latest",
    "technologies that transform your businesses to next",
    "level.",
  ];

  const cta = {
    text: "Let's Start A Project",
    link: "/contact",
  };

  const schedule = {
    text: "Schedule Meeting",
    link: "krishna-thakur-h3qhw6/lets-meet",
  };

  const stats = {
    count: "+400",
    title: "Projects",
  };

  const customerAvatars = [
    "small-img-4.png",
    "small-img-3.png",
    "small-img-2.png",
    "small-img-1.png",
  ];

  const satisfaction = {
    rating: 5,
    percent: "99%",
    label: "Client Satisfaction",
  };

  return (
    <section
      className="py-5 px-9 font-poppins"
      style={{
        background:
          "linear-gradient(rgba(243, 246, 253, 0.7) 0%, rgba(243, 246, 253, 0) 86.26%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:flex lg:items-center lg:justify-between">
        {/* Left Content */}
        <div className="lg:w-1/2 space-y-4">
          <motion.h6
            className="text-sm text-blue-500"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            E M P O W E R M E N T
          </motion.h6>

          <motion.h1
            className="text-5xl font-bold text-gray-900 leading-snug"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {heading}
          </motion.h1>

          <motion.span
            className="block text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {subHeading}
          </motion.span>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h4 className="text-xl font-semibold text-blue-700">
              <Typewriter
                words={servicesToType}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
              <span className="text-black"> Services</span>
            </h4>
          </motion.div>

          {/* Description */}
          <motion.div
            className="text-gray-600 space-y-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {description.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex gap-4 pt-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <a
              href={cta.link}
              className="bg-blue-600 text-white px-5 py-3 rounded-full font-semibold hover:bg-blue-700"
            >
              {cta.text}
            </a>
            <button
              onClick={() => navigate("/AppointmentBook")} // ✅ Navigate on click
              className="border border-blue-600 text-blue-600 px-5 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white flex items-center"
            >
              Schedule Meeting
              <span className="inline-block ml-1">
                <MdArrowOutward />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2 mt-10 lg:mt-0">
          <motion.div
            className="relative lg:mt-10 mb-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 }}
          >
            {/* Main Image */}
            <img
              src="/assets/HeroSection/Layer.png"
              alt="Empowerment"
              className="w-[450px] h-[400px]  hidden lg:block"
            />

            {/* Circle Stat */}
            <motion.div
  className="absolute bottom-4 right-4 bg-blue-600 text-white rounded-full w-20 h-20 shadow-lg text-center hidden lg:flex items-center justify-center"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 1.3 }}
>
  <div className="text-sm font-bold leading-tight">
    {stats.count}
    <br />
    <span className="text-xs font-normal">{stats.title}</span>
  </div>
</motion.div>
          </motion.div>

          {/* Review Sections */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            {/* Customer Review */}
            <div className="p-4 rounded-lg shadow-md flex items-center bg-white h-full">
              <div className="avatars flex -space-x-2 mr-3">
                {customerAvatars.map((img, index) => (
                  <img
                    key={index}
                    src={`/assets/HeroSection/${img}`}
                    className="w-8 h-8 rounded-full border"
                    alt={`team-${index}`}
                  />
                ))}
              </div>
              <p className="text-sm font-medium">Our Customer Review</p>
            </div>

            {/* Client Satisfaction */}
            <div className="p-4 rounded-lg shadow-md flex flex-col justify-center bg-white h-full">
              <div className="star-rating flex space-x-1 text-yellow-400 mb-2">
                {Array(satisfaction.rating)
                  .fill(0)
                  .map((_, i) => (
                    <FaStar key={i} />
                  ))}
              </div>
              <p className="text-sm">
                {satisfaction.percent}
                <br />
                <span className="text-gray-500">{satisfaction.label}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

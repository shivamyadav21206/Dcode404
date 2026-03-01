import React from "react";
import { FaBrain, FaRobot, FaDatabase, FaCloud } from "react-icons/fa";

const categories = [
  {
    icon: <FaBrain className="text-3xl text-blue-600 mb-3 size-10" />,
    title: "Artificial Intelligence",
    desc: "Automate decision-making with smart systems.",
  },
  {
    icon: <FaRobot className="text-3xl text-blue-600 mb-3 size-10" />,
    title: "Machine Learning",
    desc: "Enable systems to learn from data and improve.",
  },
  {
    icon: <FaDatabase className="text-3xl text-blue-600 mb-3 size-10" />,
    title: "Data Science",
    desc: "Extract insights and knowledge from datasets.",
  },
  {
    icon: <FaCloud className="text-3xl text-blue-600 mb-3 size-10" />,
    title: "Cloud Computing",
    desc: "Leverage scalable computing over the internet.",
  },
];

const ProjectPromo = () => {
  return (
    <section
      className="py-20 px-9 font-sans"
      style={{
        background:
          "linear-gradient(rgba(243, 246, 253, 0.7) 0%, rgba(243, 246, 253, 0) 86.26%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        {/* Top: Text & Image side-by-side */}
        <div className="grid md:grid-cols-2 items-center gap-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
              Empowering Final Year Projects with <br />
              <span className="text-blue-600">AI, ML & Innovation</span>
            </h1>
            <p className="text-gray-700 mb-6 text-sm md:text-base">
              Get Industry-Ready with Real-World Final Year Projects in{" "}
              <span className="font-semibold text-blue-700">AI, ML, IoT & More</span> — 
              Customized for <span className="font-semibold">COMP / IT / ECE / MECH</span> Branches.
              <br />
              Call <span className="font-bold text-blue-600">9307874543</span> to Begin Your Innovation Journey.
            </p>

            <a
              href="https://api.whatsapp.com/send/?phone=9307874563&text&type=phone_number&app_absent=0"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition"
            >
              Get in Touch
            </a>
          </div>

          <div className="flex justify-center">
            <img
              src="/assets/HeroSection/layer2.svg"
              alt="Project Promotion"
              className="w-[400px] h-auto object-contain"
            />
          </div>
        </div>

        {/* Bottom: Enhanced Categories Section */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-xl transition duration-300 border border-gray-200 hover:border-blue-200"
            >
              {cat.icon}
              <p className="text-base font-semibold text-gray-800 mb-1">
                {cat.title}
              </p>
              <p className="text-xs text-gray-600">{cat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectPromo;

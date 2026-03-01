import React from "react";
import {
  FaGlobe,
  FaRobot,
  FaMobileAlt,
  FaCogs,
  FaDesktop,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const offerings = [
  {
    icon: <FaGlobe size={40} />,
    title: "Web Development",
    description:
      "A website acts as your digital storefront, making your business accessible 24/7 and boosting credibility. It helps attract more customers, improve brand visibility, and drive sales efficiently.",
  },
  {
    icon: <FaRobot size={40} />,
    title: "AIML Developer",
    description:
      "We build intelligent solutions using AI and machine learning to automate tasks, analyze big data, and deliver smarter customer experiences. From chatbots to predictive analytics, we help you innovate faster.",
  },
  {
    icon: <FaMobileAlt size={40} />,
    title: "App Development",
    description:
      "A mobile app offers direct interaction with customers through push notifications and seamless user experiences. It increases brand loyalty, provides offline access, and enhances customer convenience.",
  },
  {
    icon: <FaCogs size={40} />,
    title: "Custom Software Development",
    description:
      "Custom software streamlines business processes, reduces manual tasks, and enhances productivity. It ensures better data security, scalability, and automation for improved efficiency.",
  },
  {
    icon: <FaDesktop size={40} />,
    title: "Desktop App Development",
    description:
      "Desktop applications offer high-performance computing with offline accessibility and advanced features. They provide better security, hardware integration, and reliability for complex business needs.",
  },
  {
    icon: <FaTools size={40} />,
    title: "IT Support",
    description:
      "Get 24/7 expert support, secure your data, and keep your business running smoothly. From server management to software maintenance, we’ve got you covered!",
  },
];

export default function Offering() {
  return (
    <section className="bg-white py-20 px-5 font-sans">
      <div className="max-w-7xl mx-auto">
        <h4 className="uppercase text-blue-600 text-sm tracking-widest mb-2">
          What We're Offering
        </h4>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-snug">
          Dealing in all professional <br />
          IT services.
        </h2>
        <p className="text-gray-600 max-w-2xl mb-10 text-sm md:text-base">
          Explore our development services designed to meet the evolving demands
          of digital transformation. Limited-time offers available now.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerings.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow bg-white"
            >
              <div className="text-blue-600 mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 mb-6">{item.description}</p>

              <p className="text-xs text-blue-600 mb-2">Limited time offer</p>
              <a
                href="/plans"
                className="mt-2 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full transition duration-200"
              >
                Plans
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

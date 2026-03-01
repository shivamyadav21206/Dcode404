import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const services = [
  {
    name: "Web Development",
    description:
       "At D CODE 404, we craft high-quality, responsive websites tailored to your brand’s identity and goals. From sleek corporate sites to engaging portfolios, we ensure your online presence is impactful, user-friendly, and optimized for both desktop and mobile devices.",
    imageLaptop: "public/assets/Case_Study/Web.png",
    imagePhone: "public/assets/Case_Study/WebPhonnne.png",
  },
  {
    name: "AL ML Development",
    description: 
        "We specialize in developing intelligent AI/ML solutions that automate processes, uncover insights, and enhance decision-making. Whether you need predictive analytics, chatbot integration, or custom machine learning models, our scalable and secure solutions are designed to streamline operations and deliver real results.",
    imageLaptop: "public/assets/Case_Study/aiml.jpg",
    imagePhone: "public/assets/Case_Study/aimlmobile.jpg",

  },
  {
    name: "App Development",
    description:
      "Our team excels in developing intuitive, performance‑driven mobile apps for iOS and Android. Whether it's a consumer‑facing app or a custom tool for your business, we focus on delivering a seamless user experience with rich functionality and beautiful design.",
    imageLaptop: "/assets/Case_Study/AppLaptop.png",
    imagePhone: "/assets/Case_Study/AppPhone.png",
  },
  {
    name: "Desktop App Development",
    description:
      "For businesses needing custom desktop applications, WeMakeSite offers full‑cycle development services. From concept to deployment, we build powerful, efficient desktop software tailored to your specific workflows and business needs.",
    imageLaptop: "/assets/Case_Study/DesktopLoptop.png",
    imagePhone: "/assets/Case_Study/DesktopPhonee.png",
  },
  {
    name: "IT Support",

    description:
      "We provide reliable and proactive IT support to ensure your technology infrastructure is always up and running. Our experienced team offers troubleshooting, system monitoring, and on‑demand support.",
    imageLaptop: "/assets/Case_Study/IT Laptop.png",
    imagePhone: "/assets/Case_Study/ITPhone.png",
  },
];

const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activeService = services[activeTab];

  return (
    <section className="bg-[#f5f7ff] py-16 px-4 sm:px-6 lg:px-10 text-center">
      <h4 className="uppercase text-blue-500 text-xs sm:text-sm mb-2 tracking-widest">
        Case Studies
      </h4>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
        Detailing of our services
      </h2>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {services.map((service, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`py-2 px-4 sm:px-6 rounded font-semibold border transition-all duration-300 min-w-[120px] text-sm sm:text-base ${
              activeTab === index
                ? "bg-black text-white"
                : "bg-white text-black border-gray-300"
            }`}
          >
            {service.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-center justify-center max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <img
            src={activeService.imageLaptop}
            alt={`${activeService.name} – Laptop View`}
            loading="lazy"
            className="rounded shadow-md w-full sm:w-[300px] max-w-full"
          />
          <img
            src={activeService.imagePhone}
            alt={`${activeService.name} – Phone View`}
            loading="lazy"
            className="rounded shadow-md w-[200px] max-w-[150px] min-w-[120px]"
          />
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-[700px] w-full text-left">
          <div className="text-xl text-blue-500 mb-2">↗</div>
          <h3 className="text-xl sm:text-2xl font-bold mb-3">
            {activeService.name}
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-5 leading-relaxed">
            {activeService.description}
          </p>
          <button className="text-blue-500 font-semibold flex items-center gap-2 text-sm hover:underline">
            Learn More <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

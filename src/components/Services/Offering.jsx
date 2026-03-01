import React from "react";
import { BrainCircuit } from "lucide-react";
import { LuRadioTower } from "react-icons/lu";
import { AppWindow } from "lucide-react";
import { Dock } from "lucide-react";
import { Cloud } from "lucide-react";



const Offerings = () => {
  const services = [
    {
      icon: <BrainCircuit className="text-blue-500 text-3xl" />,
      title: "ML DL  Development",
      description: "Subset of AI that enable system to learn from data.",
    },
    {
      icon: <LuRadioTower className="text-blue-600 text-3xl" />,
      title: "IOT Development",
      description: "Activities dedicated to the design, deployment, and support of IoT solutions.",
    },
    {
      icon: <AppWindow className="text-blue-600 text-3xl" />,
      title: "App Development",
      description: "We enhance customer experiences for success.",
    },
    {
      icon: <Dock className="text-blue-600 text-3xl" />,
      title: "Desktop App Development",
      description: "We create vibrant, intuitive and minimalist web.",
    },
    {
      icon: <Cloud className="text-blue-600 text-3xl" />,
      title: "Data science and Cloud Services",
      description: "Offer efficiency and cost reduction for all organizations to help achieve business agility.",
    },
  ];

  return (
    <section className="px-8 py-16 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-10 mb-12">
          <div className="flex-1">
            <p className="text-blue-500 text-sm font-medium uppercase tracking-widest">
             project details
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 leading-tight">
              Providing all CS Domains.
            </h2>
          </div>
          <div className="flex-1 text-gray-600 text-lg">
            We provide report data and report edits everywhere, but the data formatting work is student side,   such as ppt formatting and report formatting.
          </div>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (

            <div
              key={index}
               className="bg-white rounded-xl p-6 text-center shadow-[0_5px_30px_rgba(0,0,0,0.05)] transition-transform hover:scale-105 duration-300" 

               style={{
                animationName: 'zoomIn',
                animationDuration: '0.6s',
                animationTimingFunction: 'ease-out',
                MozAnimationFillMode : 'forwards',
                animationDelay: '0s',
              
                
               }}>
            
              <div className="mb-4"
              style={{
                  //boxShadow: '0 0 15px rgba(59,130,246,0.6)',
                  borderRadius: '9999px',
                  display: 'inline-block',
                  padding: '0.5rem',
              }}
              >
                {service.icon}
                </div>
              <h3 className="font-semibold text-lg text-gray-900">
                {service.title}
                </h3>
              <p className="text-sm text-gray-600 mt-2">{service.description}</p>
            </div>
          ))}
        </div> 

    </div>
      
    </section>
  );
};

export default Offerings; 





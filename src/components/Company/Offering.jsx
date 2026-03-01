import React from 'react';
import { MonitorSmartphone, BrainCircuit, LayoutDashboard, Palette, Wrench } from "lucide-react";
import OfferingCard from '../../components/Company/OfferingCard';

const Offering = () => {
  const Offering = [
    {
      icon: <MonitorSmartphone className="w-10 h-10 text-blue-600" />,
      title: "Development",
      desc: "Our development is pixel perfect in all ways.",
    },
    {
      icon: <BrainCircuit className="w-10 h-10 text-blue-600" />,
      title: "AI ML",
      desc: "We specialize in building machine learning models that drive real-world impact.",
    },
    {
      icon: <LayoutDashboard className="w-10 h-10 text-blue-600" />,
      title: "CRM Solutions",
      desc: "We enhance customer experiences for success.",
    },
    {
      icon: <Palette className="w-10 h-10 text-blue-600" />,
      title: "Web Design",
      desc: "We create vibrant, intuitive and minimalist web",
    },
    {
      icon: <Wrench className="w-10 h-10 text-blue-600" />,
      title: "IT Support",
      desc: "We offer expert assistance for your IT issues.",
      tag: "Free!",
    },
  ];

  return (
    <section className="bg-black text-white pt-10 pb-10 px-4 sm:px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

      
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 text-sm font-medium'>
          <div>
            <h4 className='text-sm text-blue-800 uppercase tracking-widest mb-2 font-semibold'>WHAT WE’RE OFFERING</h4>
            <h2 className='text-white text-3xl sm:text-4xl font-bold mt-3 mb-6 leading-snug'>
              Dealing in all professional <br className='hidden sm:block' /> IT services.
            </h2>
          </div>
          <div>
            <p className='text-gray-400 text-base mt-8 font-serif text-left'>
              One fundamental aspect of IT services is infrastructure management. This involves the design,
              implementation, and maintenance of the hardware, software, networks, and servers.
            </p>
          </div>
        </div>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
          {Offering.map((Offers, index) => (
            <OfferingCard key={index} {...Offers} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offering;

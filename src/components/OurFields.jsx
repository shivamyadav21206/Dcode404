import React from 'react';

const OurWork = () => {
  const industries = [
    {
      name: 'Healthcare',
      image: '/assets/images/SujitC/OurFields/healthcare.jpg',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      name: 'Education',
      image: '/assets/images/SujitC/OurFields/education.jpg',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    },
    {
      name: 'Logistics',
      image: '/assets/images/SujitC/OurFields/logistics.png',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    },
    {
      name: 'Supermarkets',
      image: '/assets/images/SujitC/OurFields/Supermarkets.png',
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600'
    },
    {
      name: 'Hotels',
      image: '/assets/images/SujitC/OurFields/hotel.jpg',
      color: 'bg-gray-800',
      hoverColor: 'hover:bg-gray-900'
    },
    {
      name: 'Banks',
      image: '/assets/images/SujitC/OurFields/bank.jpg',
      color: 'bg-indigo-500',
      hoverColor: 'hover:bg-indigo-600'
    },
    {
      name: 'Restaurants',
      image: '/assets/images/SujitC/OurFields/resturants.jpg',
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600'
    },
    {
      name: 'Real Estate',
      image: '/assets/images/SujitC/OurFields/realState.jpg',
      color: 'bg-teal-500',
      hoverColor: 'hover:bg-teal-600'
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-500 text-sm font-medium tracking-widest uppercase mb-4">
            OUR FIELDS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Industries We Serve
          </h2>
        </div>

       <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-8 w-full">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="bg-gray-50 hover:bg-gray-100 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl flex items-center justify-center flex-row gap-4">
                <div className={`w-16 h-16 ${industry.color} ${industry.hoverColor} rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 overflow-hidden`}>
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {industry.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;

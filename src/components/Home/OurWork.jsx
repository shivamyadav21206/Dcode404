import React from 'react';

const OurFields = () => {
  const projects = [
    {
      name: 'Europe Hotel',
      image: '/assets/images/SujitC/OurWorks/EuropeHotel.jpeg',
      category: 'Hotels'
    },
    {
      name: 'Office',
      image: '/assets/images/SujitC/OurWorks/Office.jpeg',
      category: 'Workplace'
    },
    {
      name: 'Ideal Property',
      image: '/assets/images/SujitC/OurWorks/Property.webp',
      category: 'Real Estate'
    },
    {
      name: 'Hotel Rameshwaram',
      image: '/assets/images/SujitC/OurWorks/Hotel Rameshwaram.webp',
      category: 'Hotels'
    },
    {
      name: 'Myrle School',
      image: '/assets/images/SujitC/OurWorks/Myrleschool.jpeg',
      category: 'Education'
    },
    {
      name: ' International School',
      image: '/assets/images/SujitC/OurWorks/InternationalSchool.jpeg',
      category: 'Education'
    },
    {
      name: 'Renuka Trips Goa',
      image: '/assets/images/SujitC/OurWorks/RenukaTrips.jpeg',
      category: 'Tourism'
    },
    {
      name: 'Hospital San José',
      image: '/assets/images/SujitC/OurWorks/Hospital.webp',
      category: 'Healthcare'
    }
  ];

  return (
    <section className="py-10 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-500 text-sm font-medium tracking-widest uppercase mb-4">
            OUR WORKS
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Some of Our Works
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
                    {project.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurFields;
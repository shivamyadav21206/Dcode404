import React from 'react';

const products = [
  {
    title: "Library Management",
    description: "Business specific",
    subtext: "management software",
    image: "/assets/OurProduct/Library.png",
  },
  {
    title: "Institute Management",
    description: "Best Management software",
    subtext: "for Institute",
    image: "/assets/OurProduct/Institutemg.png",
  },
  {
    title: "School Management",
    description: "Best Management software",
    subtext: "for School",
    image: "/assets/OurProduct/School.png",
  },
  {
    title: "Hotel / Restaurant Management",
    description: "Best Management software",
    subtext: "for Restaurant.",
    image: "/assets/OurProduct/Hotel.png",
  },
  {
    title: "Employee Management",
    description: "We create vibrant, intuitive",
    subtext: "and minimalist Management",
    image: "/assets/OurProduct/Employemanagement.png",
  },
  {
    title: "CRM / ERP Management",
    description: "Best ERP Management",
    subtext: "software for Business.",
    image: "/assets/OurProduct/CRM.png",
  },
  {
    title: "Client Management",
    description: "Management your clients",
    subtext: "easily.",
    image: "/assets/OurProduct/Client.png",
  },
  {
    title: "Inventory Management",
    description: "Best Management software",
    subtext: "for Inventory business.",
    image: "/assets/OurProduct/Inventory.png",
  },
  {
    title: "Legal Management",
    description: "Best Management software",
    subtext: "for Legal.",
    image: "/assets/OurProduct/Legal.png",
  },
  {
    title: "Hospital Management",
    description: "Best hospital Management",
    subtext: "software",
    image: "/assets/OurProduct/Billing.png",
  },
];

const OurProducts = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
      <h4 className="uppercase text-blue-600 text-sm tracking-widest mb-2 text-center">
        Our Products
      </h4>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
        Developed many management softwares for
      </h1>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10 text-center">
        many Industries
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 justify-items-center">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl text-center p-6 hover:shadow-lg transition-shadow w-full max-w-[240px]"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-12 h-12 mx-auto mb-4 object-contain"
            />
            <h3 className="text-md font-semibold text-gray-800 mb-1">
              {product.title}
            </h3>
            <p className="text-sm text-gray-600">{product.description}</p>
            <p className="text-sm text-gray-600">{product.subtext}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurProducts;

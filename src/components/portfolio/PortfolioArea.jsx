import React from 'react'
import PortfolioCard from './PortfolioCard'

const projects = [
  {
    title: "E-commerce platform development",
    image: "/assets/PortfolioSection/websiteimg1.png",
  },
  {
    title: "Electronic brand marketing",
    image: "/assets/PortfolioSection/websiteimg2.png",
  },
  {
    title: "Mobile app development in ios",
    image: "/assets/PortfolioSection/websiteimg3.jpg",
  },
  {
    title: "Get into virtual reality world",
    image: "/assets/PortfolioSection/websiteimg4.png",
  },
];

const bottomCards = [
  {
    title: "Woo commerce",
    description: "A E-commerce site for london based company",
    dark: true,
  },
  {
    title: "Branding for Studio",
    description: "Boosting service for electronic based company",
    dark: false,
  },
  {
    title: "Swift App Development",
    description: "Mobile app for productivity in Iphone",
    dark: false,
  },
  {
    title: "VR Development",
    description: "Watch everything in virtual reality world",
    dark: true,
  },
];

const newCards = [
  {
    title: "Cloud service developed by bluebase",
    image: "/assets/PortfolioSection/newcardimg1.png",
  },
  {
    title: "Productivity app in your hand",
    image: "/assets/PortfolioSection/newcardimg2.png",
  },
  {
    title: "Coustomer crm in slaesforce",
    image: "/assets/PortfolioSection/newcardimg3.png",
  },
  {
    title: "ERP solution implimented bluebase",
    image: "/assets/PortfolioSection/newcardimg4.png",
  },
];


const PortfolioArea = () => {
  return (
    <section className="bg-gray-50 py-14 px-6 text-center">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto text-left">
        {projects.map((project, index) => (
          <PortfolioCard
            key={index}
            image={project.image}
            title={project.title}
          />
        ))}
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 max-w-7xl mx-auto m-8">
        {bottomCards.map((card, index) => (
          <div
            key={index}
            className={`rounded-xl p-5 shadow-md hover:shadow-xl transition duration-300 text-left ${
              card.dark ? "bg-black text-white" : "bg-gray-100 text-gray-900"
            }`}
          >
            <h3 className="text-base font-semibold flex items-center gap-1">
              {card.title} <span>↗</span>
            </h3>
            <p className="text-sm mt-1">{card.description}</p>
          </div>
        ))}
      </div><br /> <br /><br />

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto m-4 text-left">
        {newCards.map((newCard, index) => (
          <PortfolioCard
            key={index}
            image={newCard.image}
            title={newCard.title}
          />
        ))}
      </div>

      {/* Small Cards Section */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 max-w-7xl mx-auto text-left">
        {/* Card 1 - Cloud Service */}
        <div className="bg-[#5A7093] text-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all min-h-[140px]">
          <h3 className="text-base font-semibold flex items-center gap-1 whitespace-nowrap">
            Cloud Service <span className="text-sm">↗</span>
          </h3>
          <p className="text-sm mt-2 break-words">
            Building a server for a new start up company
          </p>
        </div>

        {/* Card 2 - Application for Watch */}
        <div className="bg-[#F7F7F7] text-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all min-h-[140px]">
          <h3 className="text-base font-semibold flex items-center gap-1 whitespace-nowrap">
            Application for Watch <span className="text-sm">↗</span>
          </h3>
          <p className="text-sm mt-2 break-words">
            Our slack app for your wrist smartwatch
          </p>
        </div>

        {/* Card 3 - CRM Solutions */}
        <div className="bg-[#D9D9D9] text-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all min-h-[140px]">
          <h3 className="text-base font-semibold flex items-center gap-1 whitespace-nowrap">
            CRM Solutions <span className="text-sm">↗</span>
          </h3>
          <p className="text-sm mt-2 break-words">
            Customer relationship app using Salesforce
          </p>
        </div>

        {/* Card 4 - ERP Solutions */}
        <div className="bg-[#F3F2DC] text-gray-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all min-h-[140px]">
          <h3 className="text-base font-semibold flex items-center gap-1 whitespace-nowrap">
            ERP Solutions <span className="text-sm">↗</span>
          </h3>
          <p className="text-sm mt-2 break-words">
            Saas Service for a brand new Woo Commerce Company
          </p>
        </div>
     </div>
 </section>
  )
}

export default PortfolioArea

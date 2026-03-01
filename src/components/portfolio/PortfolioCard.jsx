import React from "react";

const PortfolioCard = ({ image, title}) => {
  return (
    <div className="relative h-[450px] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer group">
      {/* Image fills card */}
      <img
        src={image}
        alt={title}
        className="w-full h-full  object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Text over the image */}
      <div className=" text-white absolute top-0 w-full bg-gradient-to-t text-12xl p-4">
        <h3 className="text-4xl font-semibold flex items-left gap-1">
          {title} 
        </h3>
      </div>
    </div>
  );
};

export default PortfolioCard;

import React from "react";

const OfferingCard = ({ icon, title, desc, tag }) => {
  return (
    <div className="bg-white text-black rounded-xl h-full  flex-col p-6 relative shadow-md">
      {icon}
      <h3 className="text-lg font-semibold mt-5">{title}</h3>
      <p className="text-sm text-gray-600 mt-4">{desc}</p>
      {tag && (
        <span className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          {tag}
        </span>
      )}
    </div>
  );
};

export default OfferingCard;

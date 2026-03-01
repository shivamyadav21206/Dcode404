import React from "react";

const logos = [
  "daikytiffin_icon.png",
  "zenix_icon.png",
  "olecons_icon.png",
  "codexlaza_icon.jpg",
  "badamission_icon.jpg",
  "roomigo_icon.png",
  "bjgold_icon.png",
  "dashrdp_icon_2.png",
];

const ClientLogos = () => {
  return (
    <section className="overflow-hidden bg-white py-15">
  <div className="relative w-full px-6">
    <div className="overflow-hidden">
      <div className="flex w-max animate-marquee gap-10 px-100">
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[160px] h-[100px] flex justify-center items-center bg-white rounded-lg shadow-md p-4"
          >
            <img
              src={`/assets/ClientSection/${logo}`}
              alt={`Client ${i + 1}`}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

  );
};

export default ClientLogos;

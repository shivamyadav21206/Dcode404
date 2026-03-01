import React from "react";

const stats = [
    {
        number: "400+",
        title: "Projects",
        desc: "We are spread around the word.",
    },
    {
        number: "100%",
        title: "Client Satisfaction",
        desc: "Our clients are happy with our service.",
    },
    {
        number: "100%",
        title: "on Time Delivery",
        desc: "Our customers are from many countries.",
    },
    {
        number: "2019",
        title: "We Established On",
        desc: "Our company have a great history.",
    },
]

const Statecards = () => {
  return (
    <section className="py-10 px-4 bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-xl shadow-sm text-center p-6 hover:shadow-md transition duration-300"
          >
            <h2 className="text-3xl font-bold text-blue-600">{item.number}</h2>
            <h3 className="mt-2 font-semibold text-gray-900">{item.title}</h3>
            <p className="text-gray-500 mt-1 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statecards;
 
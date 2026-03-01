import React, { useState } from "react";

const plans = [
  {
    title: "Entry Level Package",
    originalPrice: "₹10,000",
    currentPrice: "₹4,999",
    features: [
      "10 Pages",
      "1 Year Hosting",
      "Free .in Domain",
      "Real-World Use Case Mapping",
      "Responsive Design",
      "Social Media Integration",
    ],
  },
  {
    title: "Medium Package",
    originalPrice: "₹20,000",
    currentPrice: "₹9,999",
    features: [
      "20 Pages",
      "1 Year Hosting",
      "Free .in/.com Domain",
      "Real-World Use Case Mapping",
      "Responsive Design",
      "Social Media Integration",
    ],
  },
  {
    title: "Premium Package",
    originalPrice: "₹30,000",
    currentPrice: "₹19,999",
    features: [
      "Unlimited Pages",
      "2 Years Hosting",
      "Free .in/.com Domain",
      "5 Emails",
      "Responsive Design",
      "Social Media Integration",
    ],
  },
];

const marketingPlans = [
  {
    title: "Starter Marketing",
    originalPrice: "₹8,000",
    currentPrice: "₹4,999",
    features: [
      "Custom IEEE Paper Formatting",
      "Code Documentation",
      "Synopsis",
      "Tech Stack Consulting",
      "Basic Analytics",
      "Code Execution Demo",
    ],
  },
  {
    title: "Growth Marketing",
    originalPrice: "₹15,000",
    currentPrice: "₹8,999",
    features: [
      "Custom IEEE Paper Formatting",
      "Secured Code Deployment",
      "Tech Stack Consulting",
      "Bi-weekly Report",
      "Email Marketing",
      "Tech Stack Audit & Modernization Plan",
    ],
  },
  {
    title: "Pro Marketing",
    originalPrice: "₹25,000",
    currentPrice: "₹14,999",
    features: [
      "Base Paper (IEEE Paper) with Explanation",
      "5 to 10 Reference papers related to our project",
      "PPT",
      "Stage - 1 Report",
      "Algorithms Details",
      "Integration of Open Source Libraries",
    ], 
  },
];

const Website = () => {
  const [activePlan, setActivePlan] = useState(null);
  const closeModal = () => setActivePlan(null);

  return (
    <div className="py-16 px-4 bg-white text-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-800">
        Website Development Plans
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-xl transition duration-300"
          >
            <div className="mb-4">
              <p className="line-through text-gray-500 text-lg">
                {plan.originalPrice}
              </p>
              <p className="text-3xl font-bold text-blue-600">
                {plan.currentPrice}
                <span className="text-black text-xl font-normal"> /-</span>
              </p>
            </div>
            <h3 className="font-semibold text-lg text-gray-800 mb-2">
              {plan.title}
            </h3>
            <ul className="text-left mb-6 pl-4 list-disc text-sm text-gray-700">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
              onClick={() => setActivePlan(plan)}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>

      <div className="pt-20">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">AIML / DL Development</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {marketingPlans.map((plan, index) => (
            <div
              key={index}
              className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-xl transition duration-300"
            >
              <div className="mb-4">
                <p className="line-through text-gray-500 text-lg">
                  {plan.originalPrice}
                </p>
                <p className="text-3xl font-bold text-blue-600">
                  {plan.currentPrice}
                  <span className="text-black text-xl font-normal"> /-</span>
                </p>
              </div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                {plan.title}
              </h3>
              <ul className="text-left mb-6 pl-4 list-disc text-sm text-gray-700">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                onClick={() => setActivePlan(plan)}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>

      {activePlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white p-8 rounded-xl w-full max-w-md shadow-xl relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl"
            >
              &times;
            </button>
            <h3 className="text-xl font-bold mb-2 text-blue-600">
              {activePlan.title}
            </h3>
            <p className="text-gray-500 line-through">{activePlan.originalPrice}</p>
            <p className="text-2xl font-bold mb-4 text-blue-700">
              {activePlan.currentPrice}
            </p>
            <ul className="list-disc pl-5 text-left text-gray-700 mb-4 text-sm space-y-1">
              {activePlan.title === "Pro Marketing" ? (
                <>
                  <li>Base Paper (IEEE Paper) with Explanation</li>
                  <li>5 to 10 Reference papers related to our project</li>
                  <li>Synopsis</li>
                  <li>PPT</li>
                  <li>Stage - 1 Report</li>
                  <li>Stage - 2 Reports</li>
                  <li>SRS (All UML Diagrams) For Software project</li>
                  <li>Algorithms Details</li>
                  <li>100% source code with Running</li>
                  <li>Line by line code explanation</li>
                  <li>Online support Using Any Desk/TeamViewer software</li>
                  <li>Online training sessions on Google Meet / Zoom</li>
                  <li>
                    Report data and edits provided,
                    <br />
                    <span className="italic text-xs">
                      (*Formatting responsibility on student side)
                    </span>
                  </li>
                  <li>Changes in GUI</li>
                  <li>Support provided up to final submission</li>
                </>
              ) : (
                activePlan.features.map((f, i) => <li key={i}>{f}</li>)
              )}
            </ul>
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Website;
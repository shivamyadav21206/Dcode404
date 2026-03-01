import React from 'react';
import { FaQuestionCircle } from 'react-icons/fa';

const faqs = [
  {
    question: "What does your company will provide?",
    answer:
      "At our IT service company, we give offer a comprehensive range of server solutions, including managed IT in services, network infrastructure setup.",
  },
  {
    question: "Can you assist with recovery planning?",
    answer:
      "Yes, we provide IT training tailored to your business needs. Our training is programs cover various IT aspects, our high including software usage, cybersecurity",
  },
  {
    question: "Do you offer training for employees?",
    answer: "",
  },
  {
    question: "Can you help with cloud management?",
    answer: "",
  },
  {
    question: "Do you offer 24/7 support for services?",
    answer: "",
  },
  {
    question: "How can get started with your services?",
    answer: "",
  },
];

const FAQpage = () => {
  return (
    <div className="bg-[#f1f5fd] py-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <p className="text-blue-700 text-sm font-semibold tracking-widest uppercase mb-2">
          FAQ Section
        </p>
        <h2 className="text-3xl font-bold mb-10 text-gray-900">
          Frequently asked questions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <FaQuestionCircle className="text-blue-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                  {faq.answer && (
                    <p className="mt-2 text-sm text-gray-600">{faq.answer}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQpage;
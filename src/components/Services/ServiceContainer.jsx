import React from 'react';

const cardData = [
  {
    title: 'AI & ML',
    color: 'bg-blue-600',
    points: [
      'IEEE base paper with explanation.',
      '5–10 research reference papers.',
      'Project synopsis tailored to AI/ML.',
      'Stage-wise reports (Stage 1 & 2).',
      'SRS with UML diagrams (for software projects).',
      'Explanation of ML/DL algorithms used.',
      '100% running source code with step-by-step explanation.',
      'Code walkthrough sessions online (Google Meet / Zoom).',
    ],
  },
  {
    title: 'Apps',
    color: 'bg-blue-600',
    points: [
      'Android (Java/Kotlin) or hybrid apps (Flutter/React Native)',
      'IEEE base paper and related references.',
      'Functional prototype with backend integration.',
      'Source code with real-time testing & explanation.',
      'Feature modifications and UI/UX guidance.',
      'Technical documentation (Synopsis, PPT, Reports).',
      'Live support during app testing using AnyDesk/TeamViewer.',
      'Use of tools like Postman for API testing and debugging.',
    ],
  },
  {
    title: 'IOT',
    color: 'bg-blue-600',
    points: [
      'Real-time IoT-based project ideas and implementation.',
      'Hardware + software integration (NodeMCU, Raspberry Pi, Arduino).',
      'Cloud connectivity (MQTT, Firebase, AWS IoT).',
      'Sensor-based automation with remote monitoring.',
      'Embedded code explanation (C/C++/Python).',
      'Online training & troubleshooting sessions.',
      'Stage-wise report documentation + final report help.',
      
    ],
  },
  {
    title: 'Cloud Service',
    color: 'bg-blue-600',
    points: [
      'Cloud-based architecture design (AWS/Azure/GCP).',
      'Implementation of cloud services (storage, compute, APIs).',
      'Project explanation + live demonstration.',
      'UML diagrams & complete documentation package.',
      'Code and infrastructure deployment guidance.',
      'Report support and session-based training.',
      'Built-in AI features for predictive analytics and customer behavior insights.',
      'Cloud-based solutions for remote access with offline syncing capabilities.',
    ],
  },
];

const ServiceCards = () => {
  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto">
    
    {/* Centered Top Text */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-blue-800 mb-4">Our Service</h2>
      <p className="text-lg  text-gray-600 max-w-5xl mx-auto">
          At our core, we deliver tailored digital solutions designed to elevate your business. From high-performance websites and mobile apps to advanced e-commerce platforms and CRM systems, our services are built to meet modern demands. We combine user-centric design, powerful integrations, and secure technologies to help you grow faster and serve your customers better.
      </p>
    </div>

    {/* Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {cardData.map((card, index) => (
        <div key={index} className="bg-blue-50 p-8 rounded-xl shadow-md">
          <div className={`inline-block ${card.color} text-white text-lg font-semibold px-5 py-2 rounded-full mb-6`}>
            {card.title}
          </div>
          <ul className="list-disc list-inside space-y-3 text-gray-800">
            {card.points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
      <div class="mt-10 lg:-mr-170 text-center space-y-4">
        <p class="text-lg  font-semibold">📅 To Get Started:</p>
          <p class="text-gray-700">
          Kindly arrange a <span class="font-medium text-blue-600">Google Meet with Govind Sir</span> including all group members to discuss project scope, deliverables, and timelines.
        </p>
        <p class="text-gray-800 font-medium">
        🙏 Call or WhatsApp only on: <span class="text-blue-500">9307874563</span>
        </p>
      </div>

    </div>
  </div>
</div>

  );
};

export default ServiceCards;
import React from 'react';
import { Search, Wrench, Headphones } from 'lucide-react';

const Consulting = () => {
  const processSteps = [
    {
      id: '01',
      title: 'Discovery and Analysis',
      description: 'Perform a analysis of the client\'s existing IT systems.',
      icon: Search
    },
    {
      id: '02',
      title: 'Tailored Solutions',
      description: 'Develop IT solutions based on the analysis phase.',
      icon: Wrench
    },
    {
      id: '03',
      title: 'Deployment and Support',
      description: 'Regularly communicate with our client to any concern.',
      icon: Headphones
    }
  ];

  const features = [
    '24/7 Full Service Support',
    'Immediate Response',
    'Easy to Approach us'
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-blue-500 text-sm font-medium tracking-widest uppercase mb-4">
            CONSULTING EXCELLENCE
          </p>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Best pathway to<br />
                our clients.
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Our consulting process begins with a thorough assessment of your current IT infrastructure, workflows, and pain points.
              </p>
              
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="space-y-8">
                {processSteps.map((step, index) => (
                  <div
                    key={step.id}
                    className="group relative"
                  >
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100">
                          <span className="text-blue-500 text-xl font-bold">{step.id}</span>
                        </div>
                      </div>
                      
                      <div className="group-hover:scale-105 transition-all duration-300 flex-1">
                        <div className="bg-white group-hover:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 group-hover:border-gray-900 transition-all duration-300 cursor-pointer">
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-2 transition-colors duration-300">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 group-hover:text-gray-300 transition-colors duration-300">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {index < processSteps.length - 1 && (
                      <div className="absolute left-6 top-16 w-0.5 h-16 bg-gray-200"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consulting;
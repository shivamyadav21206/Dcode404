import React from "react";
import { Check } from "lucide-react"; // Or replace with your check icon of choice

const WhyChooseUs = () => {
  const features = [
    "Research IEEE Paper based on your topic",
    "5 to 10 Reference papers related to our project",
    "Synopsis",
    "PPT",
    "Stage - 1 LaTeX Report",
    "Stage - 2 LaTeX Reports",
    "All UML Diagrams For Software project",
    "Algorithms Details",
    "100% source code with Running",
    "Line by line code explanation",
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50 font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-blue-600 font-medium text-lg mb-3 uppercase tracking-wide">
                Why Choose Us
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Why People Choose Our Web Solutions?
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We Work On All Domains Like: Artificial Intelligence, Machine Learning, Deep Learning, Data Science, Cloud Computing, Android Application, Robotics, Embedded, IOT, Mechatronics, Design Analysis & We provide report data and report edits everywhere, but the data formatting work is student side,   such as ppt formatting and report formatting. 
              </p>

              {/* Feature List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Professional team working"
              className="rounded-2xl shadow-2xl w-full h-80 lg:h-110 object-cover"
            />

            {/* Floating Top Right Stat */}
            <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-4 min-w-[140px]">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 rounded-lg p-2">
                  <div className="w-6 h-6 bg-blue-600 rounded-sm rotate-12"></div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">400+</div>
                  <div className="text-sm text-gray-600">Websites</div>
                  <div className="text-sm text-gray-600">Delivered</div>
                </div>
              </div>
            </div>

            {/* Bottom Left Experience Label */}
            <div className="absolute bottom-4 left-4 bg-black text-white font-semibold px-6 py-4 rounded-lg shadow-lg text-center">
              <div className="text-lg font-bold">5+ Years</div>
              <div className="text-sm">IEEE Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

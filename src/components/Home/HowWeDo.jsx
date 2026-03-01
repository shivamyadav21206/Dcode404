// import React from "react";
// import { MdArrowOutward } from "react-icons/md";

// const steps = {
//   row1: [
//     { icon: "hwd-icon-1.svg", title: "Brainstorming", subtitle: "Ideas" },
//     { icon: "hwd-icon-2.svg", title: "Product", subtitle: "Design" },
//     { icon: "hwd-icon-3.svg", title: "Front-End", subtitle: "Development" },
//   ],
//   row2: [
//     { icon: "hwd-icon-4.svg", title: "SEO", subtitle: "Optimization" },
//     { icon: "hwd-icon-5.svg", title: "Back-End", subtitle: "Development" },
//   ],
//   row3: [
//     { icon: "hwd-icon-6.svg", title: "Digital", subtitle: "Marketing" },
//   ],
// };

// const HowWeDo = () => {
//   return (
//     <section className="w-full bg-white py-16 px-4 font-poppins">
//       <div className="relative max-w-7xl mx-auto rounded-2xl p-6 md:p-12 pr-6 md:pr-40 bg-[#0f0f0f] overflow-hidden">

//         {/* Background */}
//         <img
//           src="/assets/HowWeDo/bg-shape-1.svg"
//           alt="Background"
//           className="absolute bottom-0 left-0 w-[1300px] z-0 pointer-events-none"
//         />

//         {/* Grid Layout */}
//         <div className="grid [@media(min-width:1346px)]:grid-cols-2 gap-10 relative z-10">
//           {/* Left Side */}
//           <div className="text-white space-y-5">
//             <h5 className="uppercase text-blue-500 text-sm tracking-wider">
//               Our Model
//             </h5>
//             <h2 className="text-4xl md:text-5xl font-bold">How we do</h2>
//             <p className="text-gray-300 text-base">
//               Save time and money with our powerful method.
//             </p>
//             <a
//               href="/how-we-do"
//               className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
//             >
//               Learn More <MdArrowOutward size={18} />
//             </a>
//           </div>

//           {/* Right Side */}
//           <div className="flex flex-col items-center gap-13 relative mt-10 [@media(min-width:1346px)]:mt-0">
//             {/* Row 1 */}
//             <div className="flex flex-col sm:flex-row justify-center gap-10 md:gap-14 relative">
//               {steps.row1.map((step, idx) => (
//                 <div className="relative" key={idx}>
//                   {/* Horizontal line between row1 cards */}
//                   {idx < steps.row1.length - 1 && (
//                     <img
//                       src="/assets/HowWeDo/linenew.png"
//                       alt="Line"
//                       className="hidden md:block absolute top-8 left-full w-32"
//                     />
//                   )}
//                   <StepCard step={step} />
//                 </div>
//               ))}
//             </div>

//             {/* Row 2 */}
//             <div className="flex flex-col sm:flex-row justify-center gap-10 md:gap-14 relative">
//               {/* SEO Card */}
//               <div className="relative">
//                 <img
//                   src="/assets/HowWeDo/linenew3.png"
//                   alt="Line"
//                   className="hidden md:block absolute -bottom-22 left-14 -translate-x-1/2 h-30"
//                 />
//                 <StepCard step={steps.row2[0]} />
//              <img
//       src="/assets/HowWeDo/linenew.png"
//       alt="Line"
//       className="hidden md:block absolute top-8 left-full w-32"
//     />
//   </div>

              

//               {/* Back-End Card */}
//               <div className="relative">
//                 <img
//                   src="/assets/HowWeDo/linenew2.png"
//                   alt="Line"
//                   className="hidden md:block absolute -top-22 left-67 -translate-x-1/2 h-30"
//                 />
//                 <StepCard step={steps.row2[1]} />
//               </div>
//             </div>

//             {/* Row 3 */}
//             <div className="relative">
//               <StepCard step={steps.row3[0]} />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // StepCard Component
// const StepCard = ({ step }) => (
//   <div className="bg-white rounded-xl shadow-lg px-4 py-4 flex items-center gap-3 w-[180px] sm:w-[200px] h-[70px] relative z-10 hover:scale-105 transition-transform duration-300">
//     <img
//       src={`/assets/HowWeDo/${step.icon}`}
//       alt={step.title}
//       className="w-9 h-9"
//     />
//     <div className="text-left">
//       <h4 className="text-blue-600 font-semibold text-sm leading-tight">
//         {step.title}
//       </h4>
//       <p className="text-gray-500 text-xs">{step.subtitle}</p>
//     </div>
//   </div>
// );

// export default HowWeDo;
import React from "react";
import { MdArrowOutward } from "react-icons/md";

const steps = {
  row1: [
    { icon: "hwd-icon-1.svg", title: "Brainstorming", subtitle: "Ideas" },
    { icon: "hwd-icon-2.svg", title: "Product", subtitle: "Design" },
    { icon: "hwd-icon-3.svg", title: "Front-End", subtitle: "Development" },
  ],
  row2: [
    { icon: "hwd-icon-4.svg", title: "SEO", subtitle: "Optimization" },
    { icon: "hwd-icon-5.svg", title: "Back-End", subtitle: "Development" },
  ],
  row3: [{ icon: "hwd-icon-6.svg", title: "Digital", subtitle: "Marketing" }],
};

const HowWeDo = () => {
  return (
    <section className="w-full bg-white py-16 px-4 font-poppins">
      <div className="relative max-w-7xl mx-auto rounded-2xl p-6 md:p-12 pr-6 md:pr-40 bg-[#0f0f0f] overflow-hidden">
        {/* Background */}
        <img
          src="/assets/HowWeDo/bg-shape-1.svg"
          alt="Background"
          className="absolute bottom-0 left-0 w-[1300px] z-0 pointer-events-none"
        />

        {/* Content Grid */}
        <div className="grid [@media(min-width:1346px)]:grid-cols-2 gap-10 relative z-10">
          {/* Left Side */}
          <div className="text-white space-y-5">
            <h5 className="uppercase text-blue-500 text-sm tracking-wider">
              Our Model
            </h5>
            <h2 className="text-4xl md:text-5xl font-bold">How we do</h2>
            <p className="text-gray-300 text-base">
              Save time and money with our powerful method.
            </p>
            <a
              href="/how-we-do"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Learn More <MdArrowOutward size={18} />
            </a>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-center gap-10 relative mt-10 [@media(min-width:1346px)]:mt-0">
            {/* All cards in vertical flex on mobile */}
            <div className="flex flex-col md:hidden gap-6 w-full items-center">
              {[...steps.row1, ...steps.row2, ...steps.row3].map(
                (step, idx, arr) => (
                  <div className="relative w-fit" key={idx}>
                    {/* Line below each except last */}
                    {idx < arr.length - 1 && (
                      <div className="absolute left-1/2 top-full h-8 w-px bg-white translate-x-[-50%]"></div>
                    )}
                    <StepCard step={step} />
                  </div>
                )
              )}
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex flex-col items-center gap-14">
              {/* Row 1 */}
              <div className="flex flex-row justify-center gap-14 relative">
                {steps.row1.map((step, idx) => (
                  <div className="relative" key={idx}>
                    {idx < steps.row1.length - 1 && (
                      <img
                        src="/assets/HowWeDo/linenew.png"
                        alt="Line"
                        className="absolute top-8 left-full w-32"
                      />
                    )}
                    <StepCard step={step} />
                  </div>
                ))}
              </div>

              {/* Row 2 */}
              <div className="flex flex-row justify-center gap-14 relative">
                <div className="relative">
                  <img
                    src="/assets/HowWeDo/linenew3.png"
                    alt="Line"
                    className="absolute -bottom-22 left-18 -translate-x-1/2 h-30"
                  />
                  <StepCard step={steps.row2[0]} />
                  <img
                        src="/assets/HowWeDo/linenew.png"
                        alt="Line"
                        className="absolute top-8 left-full w-30"
                      />
                </div>
                <div className="relative">
                  <img
                    src="/assets/HowWeDo/linenew2.png"
                    alt="Line"
                    className="absolute -top-22 left-58 -translate-x-1/2 h-30"
                  />
                  <StepCard step={steps.row2[1]} />
                </div>
              </div>

              {/* Row 3 */}
              <div className="relative">
                <StepCard step={steps.row3[0]} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// StepCard Component
const StepCard = ({ step }) => (
  <div className="bg-white rounded-xl shadow-lg px-4 py-4 flex items-center gap-3 w-[180px] sm:w-[180px] h-[70px] relative z-10 hover:scale-105 transition-transform duration-300">
    <img
      src={`/assets/HowWeDo/${step.icon}`}
      alt={step.title}
      className="w-9 h-9"
    />
    <div className="text-left">
      <h4 className="text-blue-600 font-semibold text-sm leading-tight">
        {step.title}
      </h4>
      <p className="text-gray-500 text-xs">{step.subtitle}</p>
    </div>
  </div>
);

export default HowWeDo;

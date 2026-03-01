import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "./HeroSection";
import ProjectPromo from "./ProjectPromo"; // updated import
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [<HeroSection key="hero" />, <ProjectPromo key="promo" />]; // changed slide 2

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef(null);
  const delay = 4000;

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    resetTimeout();
    if (!isHovered) {
      timeoutRef.current = setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
      }, delay);
    }
    return () => resetTimeout();
  }, [current, isHovered]);

  const next = () => {
    resetTimeout();
    setCurrent((current + 1) % slides.length);
  };

  const prev = () => {
    resetTimeout();
    setCurrent((current - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="relative overflow-hidden lg:h-[650px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.6 }}
        >
          {slides[current]}
        </motion.div>
      </AnimatePresence>

      {/* Manual Controls */}
      <div className="hidden xl:block absolute top-1/2 left-4 transform -translate-y-1/2 z-20">
        <button onClick={prev} className="p-2 bg-transparent shadow rounded-full">
          <FaChevronLeft />
        </button>
      </div>
      <div className="hidden xl:block absolute top-1/2 right-4 transform -translate-y-1/2 z-20">
        <button onClick={next} className="p-2 bg-transparent shadow rounded-full">
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default HeroSlider;

import React, { useState, useRef, useEffect } from 'react';
import { Star } from 'lucide-react';

// Testimonials data
const testimonials = [
  {
    id: 1,
    rating: 5,
    text: "D Code 404 did an amazing job on our website! The team was professional and delivered everything on time. Our new site is sleek, responsive, and has dramatically improved our user experience. Would highly recommend them for any web development needs!",
    author: "Sarah K.",
    role: "Business Owner"
  },
  {
    id: 2,
    rating: 5,
    text: "We needed a custom desktop solution for our internal workflow, and D Code 404 delivered exactly what we needed. The desktop app is fast, reliable, and has streamlined our operations. Their support was top-notch throughout the project.",
    author: "Priya D.",
    role: "IT Manager"
  },
  {
    id: 3,
    rating: 5,
    text: "Outstanding service from start to finish! The team at D Code 404 transformed our outdated platform into a modern, user-friendly interface. Their attention to detail and commitment to quality is unmatched. We've seen a 40% increase in user engagement since launch.",
    author: "Michael R.",
    role: "Product Director"
  }
];

// Geometric Background Component
const GeometricBackground = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-20"
    viewBox="0 0 400 300"
    fill="none"
  >
    <defs>
      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#333" strokeWidth="0.5"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
    <path d="M350 50 Q300 100 250 150 Q200 200 150 250 Q100 300 50 350" stroke="#333" strokeWidth="1" fill="none" />
    <path d="M400 100 Q350 150 300 200 Q250 250 200 300 Q150 350 100 400" stroke="#333" strokeWidth="1" fill="none" />
    <path d="M300 0 Q250 50 200 100 Q150 150 100 200 Q50 250 0 300" stroke="#333" strokeWidth="1" fill="none" />
  </svg>
);

// Star Rating Component
const StarRating = ({ rating }) => (
  <div className="flex space-x-1 mb-4 sm:mb-6">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 sm:w-6 sm:h-6 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
        }`}
      />
    ))}
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ testimonial }) => (
  <div className="relative bg-gray-900 rounded-2xl p-6 sm:p-8 h-[350px] sm:h-[400px] flex flex-col justify-between overflow-hidden shadow-2xl">
    <GeometricBackground />
    <div className="relative z-10">
      <StarRating rating={testimonial.rating} />
      <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
        {testimonial.text}
      </p>
    </div>
    <div className="relative z-10 mt-6">
      <h4 className="text-white text-lg sm:text-xl font-semibold mb-1">
        {testimonial.author}
      </h4>
      <p className="text-gray-400 text-sm sm:text-base">
        {testimonial.role}
      </p>
    </div>
  </div>
);

// Main Testimonial Carousel Component
const TestimonialCarousel = () => {
  const [currentTranslate, setCurrentTranslate] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startTranslate, setStartTranslate] = useState(0);
  const [cardWidth, setCardWidth] = useState(320);
  const containerRef = useRef(null);

  // Get responsive card width and gap
  const getCardWidth = () => {
    const screenWidth = window.innerWidth;
    if (screenWidth < 640) return Math.min(screenWidth - 40, 320);
    if (screenWidth < 768) return Math.min(screenWidth - 80, 400);
    if (screenWidth < 1024) return Math.min(screenWidth - 120, 500);
    if (screenWidth < 1280) return Math.min(screenWidth - 160, 600);
    return Math.min(screenWidth - 200, 700);
  };

  const gap = window.innerWidth < 640 ? 16 : window.innerWidth < 768 ? 24 : 32;
  const totalWidth = cardWidth + gap;

  // Update card width on resize
  useEffect(() => {
    const updateCardWidth = () => setCardWidth(getCardWidth());
    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);
    return () => window.removeEventListener('resize', updateCardWidth);
  }, []);

  // Create extended array for infinite scrolling
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  // Initialize position to middle
  useEffect(() => {
    setCurrentTranslate(-(totalWidth * testimonials.length));
  }, [totalWidth]);

  // Handle infinite loop repositioning
  useEffect(() => {
    if (containerRef.current) {
      const singleSetWidth = totalWidth * testimonials.length;
      if (currentTranslate > 0) {
        setCurrentTranslate(currentTranslate - singleSetWidth);
      } else if (currentTranslate < -(singleSetWidth * 2)) {
        setCurrentTranslate(currentTranslate + singleSetWidth);
      }
      containerRef.current.style.transform = `translateX(${currentTranslate}px)`;
    }
  }, [currentTranslate, totalWidth]);

  // Auto-scroll logic
  useEffect(() => {
    if (isDragging) return; // Pause auto-scroll while dragging
    const interval = setInterval(() => {
      setCurrentTranslate((prev) => prev - 1); // Move left by 1px per tick
    }, 16); // ~60fps
    return () => clearInterval(interval);
  }, [isDragging]);

  // Touch handlers
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setStartTranslate(currentTranslate);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    setCurrentTranslate(startTranslate + deltaX);
  };

  const handleTouchEnd = () => setIsDragging(false);

  // Mouse handlers
  const handleMouseStart = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setStartTranslate(currentTranslate);
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    setCurrentTranslate(startTranslate + deltaX);
  };

  const handleMouseEnd = () => setIsDragging(false);

  return (
    <div className="relative overflow-hidden w-full">
      <div
        ref={containerRef}
        className={`flex transition-none select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ gap: `${gap}px` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseStart}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseEnd}
        onMouseLeave={handleMouseEnd}
      >
        {extendedTestimonials.map((testimonial, index) => (
          <div
            key={`${testimonial.id}-${index}`}
            className="flex-shrink-0"
            style={{ width: `${cardWidth}px` }}
          >
            <TestimonialCard testimonial={testimonial} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
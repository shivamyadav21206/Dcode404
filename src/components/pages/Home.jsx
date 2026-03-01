import React from 'react';

import Header from '../Header';
import HeaderSlider from '../Home/HeaderSlider';
import ClientSection from '../Home/ClientSection';
import CaseStudies from '../Home/CaseStudies';
import Consulting from '../Consulting';
import Offering from '../Home/Offering';
import OurProducts from '../Home/OurProducts';
import TestimonialCarousel from '../Home/TestimonialCarousel';
import HowWeDo from '../Home/HowWeDo';
import OurFields from '../OurFields';
import OurWork from '../Home/OurWork';
import WhyChooseUs from '../Home/WhyChooseUs';
// import Container from '../Home/Container'; // Uncomment if this is needed

const Home = () => {
  return (
    <div>
      <HeaderSlider />
      <CaseStudies />
      <WhyChooseUs/>
      <HowWeDo />
      <Offering />
      <OurProducts />
      <Consulting />
      <ClientSection />
      <OurFields />
      <OurWork />
      <TestimonialCarousel />
      {/* <Container /> */} {/* Optional: Include only if used */}
    </div>
  );
};

export default Home;



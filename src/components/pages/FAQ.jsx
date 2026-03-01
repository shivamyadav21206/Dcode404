import React from 'react'
import FAQHeroSection from '../FAQ/FAQHeroSection';
import FAQpage from '../FAQ/FAQpage';
import Appointment from '../FAQ/Appointment';
import Service from '../Service'

const FAQ = () => {
  return (
    <div>
      <FAQHeroSection/>
      <FAQpage/>
      <Service/>
      <Appointment/>
    </div>
  )
}

export default FAQ

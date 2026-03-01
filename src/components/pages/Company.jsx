import React from 'react'
import HeroSection from '../Company/HeroSection'
import ClientSection from '../Home/ClientSection'
import OurCompany from '../Company/OurCompany'
import Offering from '../Company/Offering'
import Service from '../Service'
import Statecards from '../Company/Statecards'
import Appointment from '../FAQ/Appointment';

const Company = () => {
  return (
    <div>
      <HeroSection/>
      <Statecards/>
      <ClientSection/>
      <OurCompany/>
      <Offering/>
      <Service/>
      <Appointment/>
    </div>
  )
}

export default Company

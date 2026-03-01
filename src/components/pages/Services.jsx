import React from 'react'
import Offering from '../Services/Offering'
import OurPricing from '../Services/OurPricing'
import ServiceContainer from '../Services/ServiceContainer'
import OurWork from '../Home/OurWork';

import Consulting from '../Consulting';

const Services = () => {
  return (
    <div>
      <Offering />
      <OurPricing/>
      <OurWork/>
      <ServiceContainer/>
      <Consulting/>
    </div>
  )
}

export default Services

import React from 'react'
import Hero from '../Components/Hero'
import WhyAaritaura from '../Components/Why'
import PlatformHighlights from '../Components/Platfrom'
import TrustedIndustries from '../Components/Industries'
import OurStory from '../Components/OurStory'

const Home = () => {
  return (
    <div>
        <Hero/>
        <WhyAaritaura/>
        <OurStory/>
        <PlatformHighlights/>
        <TrustedIndustries/>
    </div>
  )
}

export default Home
import React from 'react'
import Navbar from '../components/Navbar'
import AboutHeader from '../components/AboutHeader'
import AboutSection from '../components/AboutSection'
import Footer from '../components/Footer'
import SkillsSection from '../components/SkillsSections'
import TestimonialHeader from '../components/TestimonialHeader'

const Aboutpage = () => {
  return (
    <div>
        <Navbar/>
        <AboutHeader/>
        <AboutSection/>
        <SkillsSection/>
        <TestimonialHeader/>
        <Footer/>
    </div>
  )
}

export default Aboutpage
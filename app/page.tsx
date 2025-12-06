import React from 'react'
import HeroSection from '@/components/homepage-sections/HeroSection'
import ProjectsSection from '@/components/homepage-sections/ProjectsSection'
import ExperienceSection from '@/components/homepage-sections/Experience'
import GetInTouch from '@/components/homepage-sections/GetInTouch'
import ScrollToTopButton from '@/components/ScrollToTopButton'

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <GetInTouch />
      <ScrollToTopButton />
    </main>
  )
}

export default HomePage
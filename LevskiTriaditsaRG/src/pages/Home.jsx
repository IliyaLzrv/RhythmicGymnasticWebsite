import { Link } from 'react-router-dom'
import HeroSection from '../components/home/HeroSection'
import ProgramsSection from '../components/home/ProgramsSection'
import WhyUsSection from '../components/home/WhyUsSection'
import HowItWorksSection from '../components/home/HowItWorksSection'
import SchedulePreview from '../components/home/SchedulePreview'
import CoachesPreview from '../components/home/CoachesPreview'
import GalleryPreview from '../components/home/GalleryPreview'
import TestimonialsSection from '../components/home/TestimonialsSection'
import NewsPreview from '../components/home/NewsPreview'
import FAQSection from '../components/home/FAQSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProgramsSection />
      <WhyUsSection />
      <HowItWorksSection />
      <SchedulePreview />
      <CoachesPreview />
      <GalleryPreview />
      <TestimonialsSection />
      <NewsPreview />
      <FAQSection />
    </>
  )
}


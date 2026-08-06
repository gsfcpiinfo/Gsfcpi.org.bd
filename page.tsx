// src/app/page.tsx
import { HeroSection } from '@/sections/hero-section'
import { AboutSection } from '@/sections/about-section'
import { SkillsSection } from '@/sections/skills-section'
import { ProjectsSection } from '@/sections/projects-section'
import { ServicesSection } from '@/sections/services-section'
import { GallerySection } from '@/sections/gallery-section'
import { TestimonialsSection } from '@/sections/testimonials-section'
import { ContactSection } from '@/sections/contact-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ServicesSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}
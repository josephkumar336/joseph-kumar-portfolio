import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  MouseSpotlightAndCursor,
  ParticleCanvas,
  ScrollProgressBar,
} from './components/CanvasEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutEducation } from './components/AboutEducation';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#080808] text-[#F5F5F5]">
        <ScrollProgressBar />
        <ParticleCanvas />
        <MouseSpotlightAndCursor />
        <Navbar />

        <main className="relative z-10">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <AboutEducation />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <JourneySection />
        </main>

        <ContactSection />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

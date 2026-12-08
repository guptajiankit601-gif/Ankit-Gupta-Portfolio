import { MotionConfig } from 'framer-motion';
import { AmbientOrbs } from './components/AmbientOrbs';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ResumeButton } from './components/ResumeButton';
import { SocialSidebar } from './components/SocialSidebar';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { HeroSection } from './sections/HeroSection';
import { TechStackSection } from './sections/TechStackSection';
import { WhatIDoSection } from './sections/WhatIDoSection';
import { WorkSection } from './sections/WorkSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <AmbientOrbs />
      <CustomCursor />
      <Navbar />
      <SocialSidebar />
      <ResumeButton />

      <main id="main-content" className="main-body" tabIndex={-1}>
        <div className="container-main">
          <HeroSection />
          <AboutSection />
          <WhatIDoSection />
          <EducationSection />
          <WorkSection />
          <TechStackSection />
          <ContactSection />
        </div>
      </main>
    </MotionConfig>
  );
}

import React, { useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { GalleryMarquee } from "./components/GalleryMarquee";
import { HeaderNav, HeroCover } from "./components/HeroCover";
import { CaseStudyModal, ContactModal } from "./components/Modals";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { VenturesSection } from "./components/VenturesSection";
import { PORTFOLIO } from "./data/portfolioData";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white font-sans text-[#141416] antialiased selection:bg-[#0F6B5C] selection:text-white">
      <HeaderNav resumeUrl={PORTFOLIO.owner.resumeUrl} />

      <main>
        <HeroCover onOpenProject={(proj) => setSelectedProject(proj)} />
        <AboutSection onOpenContact={() => setContactOpen(true)} />
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
        <ExperienceSection />
        <VenturesSection />
        <GalleryMarquee />
        <EducationSection />
        <SkillsSection />
        <ContactSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onConnect={() => setContactOpen(true)}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

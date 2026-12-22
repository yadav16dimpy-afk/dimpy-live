import React, { useCallback, useState } from "react";
import { HeaderNav, HeroCover } from "./components/HeroCover";
import { ContactModal } from "./components/Modals";
import { ProjectModal } from "./components/ProjectModal";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  LearningSection,
  PhotosSection,
  ProjectsSection,
  Ticker,
  WinsSection
} from "./components/Sections";
import { ScrollProgress } from "./components/motion";
import { PORTFOLIO } from "./data/portfolioData";

export default function App() {
  const [project, setProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const closeProject = useCallback(() => setProject(null), []);
  const openById = (id) => setProject(PORTFOLIO.projects.find((p) => p.id === id));

  return (
    <div id="top" className="min-h-screen bg-white font-sans text-[#141416] antialiased selection:bg-[#0F6B5C] selection:text-white">
      <ScrollProgress />
      <HeaderNav resumeUrl={PORTFOLIO.owner.resumeUrl} />
      <main>
        <HeroCover onOpenProject={openById} />
        <Ticker />
        <AboutSection />
        <ProjectsSection onSelectProject={setProject} />
        <ExperienceSection />
        <WinsSection />
        <PhotosSection />
        <LearningSection />
        <ContactSection onOpenContact={() => setContactOpen(true)} />
      </main>
      <ProjectModal project={project} onClose={closeProject} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

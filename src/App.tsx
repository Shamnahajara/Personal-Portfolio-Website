import { useState } from 'react';

import { Nav } from './components/Nav';
import { Hero } from './sections/Hero';
import { TechMarquee } from './sections/TechMarquee';
import { About } from './sections/About';
import { EngineeringDepth } from './sections/EngineeringDepth';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { OutsideCode } from './sections/OutsideCode';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { CaseStudyModal } from './sections/CaseStudy';

export default function App() {
  const [caseStudyId, setCaseStudyId] = useState<string | null>(null);

  return (
    <>
      <Nav />

      <main>
        <Hero />
        <TechMarquee />
        <About />
        <EngineeringDepth />
        <Skills />
        <Experience />
        <Projects onOpenCase={(id) => setCaseStudyId(id)} />
        <OutsideCode />
        <Contact />
      </main>

      <Footer />

      {caseStudyId && (
        <CaseStudyModal
          projectId={caseStudyId}
          onClose={() => setCaseStudyId(null)}
        />
      )}
    </>
  );
}

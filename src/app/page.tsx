import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutMe from '@/components/AboutMe';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Certificates from '@/components/Certificates';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollRevealProvider from '@/components/ScrollRevealProvider';
import { LanguageProvider } from '@/context/LanguageContext';

export default function Home() {
  return (
    <LanguageProvider>
      <ScrollRevealProvider>
        <Navbar />
        <main id="main-content">
          <Hero />
          <AboutMe />
          <Education />
          <Experience />
          <Projects />
          <Certificates />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </ScrollRevealProvider>
    </LanguageProvider>
  );
}

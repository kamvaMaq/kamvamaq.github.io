import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import WhatIBring from './components/WhatIBring';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="bg-white dark:bg-navy-950 transition-colors duration-300 overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <TechStack />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <WhatIBring />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

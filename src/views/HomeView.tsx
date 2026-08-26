import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Education } from '../components/Education';
import { Experience } from '../components/Experience';
import { Hero } from '../components/Hero';
import { Projects } from '../components/Projects';
import { TechStack } from '../components/TechStack';

export function HomeView() {
  return (
    <main className="relative z-10">
      <Hero />
      <About />
      <Education />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}

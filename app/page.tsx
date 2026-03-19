import Hero from '@/components/Hero';
import About from '@/components/About';
import CanvasSequence from '@/components/CanvasSequence';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Team from '@/components/Team';
import Approach from '@/components/Approach';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Hero />
      <About />
      <CanvasSequence />
      <Services />
      <Projects />
      <Team />
      <Approach />
      <Contact />
    </main>
  );
}

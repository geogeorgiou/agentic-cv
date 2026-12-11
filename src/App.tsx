import { ContactCTA } from '@/components/ContactCTA';
import { Experience } from '@/components/Experience';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Nav } from '@/components/Nav';
import { Stats } from '@/components/Stats';
import { TechStack } from '@/components/TechStack';

export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Experience />
        <TechStack />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}

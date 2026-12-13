import { FilmGrain, VeilRegion } from './components/Ambient';
import { useReveal } from './hooks/useReveal';
import { SmoothScroll } from './motion/SmoothScroll';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Nav } from './sections/Nav';
import { SiteStrip } from './sections/SiteStrip';
import { StackStrip } from './sections/StackStrip';
import { Services } from './sections/Services';
import { Websites } from './sections/Websites';
import { Work } from './sections/Work';

function Page() {
  useReveal();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <SiteStrip />
        <StackStrip />
        <VeilRegion>
          <About />
        </VeilRegion>
        <Websites />
        <Work />
        <Services />
        <Education />
        <Contact />
      </main>
      <Footer />
      <FilmGrain />
    </>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <Page />
    </SmoothScroll>
  );
}

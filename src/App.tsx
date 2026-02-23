import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InstitutionalData } from './components/InstitutionalData';
import { TerminalExperience } from './components/TerminalExperience';
import { Testimonials } from './components/Testimonials';
import { DemoOne } from './components/DemoOne';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-inter text-black selection:bg-sakura-pink selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <InstitutionalData />
        <TerminalExperience />
        <DemoOne />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { Advantages } from './components/Advantages';
import { Definition } from './components/Definition';
import { DesktopEnvironments } from './components/DesktopEnvironments';
import { Distributions } from './components/Distributions';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LearnMore } from './components/LearnMore';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-linux-white text-text-dark">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <Definition />
        <Advantages />
        <Distributions />
        <DesktopEnvironments />
        <LearnMore />
      </main>
      <Footer />
    </div>
  );
}

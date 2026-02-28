import { useState } from 'react';
import { CodeIntro } from './components/CodeIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Products } from './components/Products';
import { Portfolio } from './components/Portfolio';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Creative Code Intro Animation */}
      {!introComplete && <CodeIntro onComplete={() => setIntroComplete(true)} />}
      
      {/* Main Content */}
      <div className={`transition-opacity duration-1000 ${introComplete ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />
        <Hero />
        <Services />
        <Products />
        <Portfolio />
        <Team />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

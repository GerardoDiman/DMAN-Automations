import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Services from './components/Services';
import Benefits from './components/Benefits';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-darker font-sans text-slate-50 selection:bg-brand-orange selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <Services />
        <Benefits />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;

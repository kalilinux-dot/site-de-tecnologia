import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardMockup from './components/DashboardMockup';
import Features from './components/Features';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark-900 overflow-hidden font-sans">
      <Navbar />
      <main>
        <Hero />
        <DashboardMockup />
        <Stats />
        <Features />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;

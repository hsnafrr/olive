import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PromoBanner from './components/PromoBanner';
import About from './components/About';
import Menu from './components/Menu';
import Owners from './components/Owners';
import History from './components/History';
import Locations from './components/Locations';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <PromoBanner />
      <Hero />
      <About />
      <Menu />
      <Owners />
      <History />
      <Locations />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

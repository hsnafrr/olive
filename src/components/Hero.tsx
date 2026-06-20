import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Star, Store } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

const heroImages = [
  'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
];

export default function Hero() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const [visible, setVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(slideInterval);
  }, []);

  const scrollToLocations = () => {
    document.querySelector('#locations')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #0a0a0a 0%, #1a0505 40%, #0d0d0d 100%)'
          : 'linear-gradient(135deg, #fff8f8 0%, #fff3e0 40%, #fff 100%)',
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-hero-pattern pointer-events-none" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Geometric shapes */}
      <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-brand-red rounded-full opacity-40 animate-float" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-brand-yellow rounded-full opacity-30 animate-float" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-brand-red rounded-full opacity-20 animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="container-max section-padding w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-red/10 border border-brand-red/20 mb-6">
              <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
              <span className="text-brand-red font-semibold text-sm">{t('hero.badge')}</span>
            </div>

            {/* Main Title */}
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-none mb-4">
              <span className="text-gradient-red">OLIVE</span>
              <br />
              <span className={isDark ? 'text-white' : 'text-brand-black'}>FRIED</span>
              <br />
              <span className={isDark ? 'text-white' : 'text-brand-black'}>CHICKEN</span>
            </h1>

            {/* Tagline */}
            <p className={`text-lg md:text-xl font-semibold mb-3 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              {t('hero.tagline')}
            </p>
            <p className={`text-sm md:text-base mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={scrollToLocations}
                className="btn-primary text-base px-8 py-4 rounded-full shadow-red-glow animate-pulse-glow"
              >
                <MapPin className="w-5 h-5" />
                {t('hero.cta.primary')}
              </button>
              <button
                onClick={scrollToMenu}
                className="btn-secondary text-base px-8 py-4 rounded-full"
              >
                {t('hero.cta.secondary')}
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
                </div>
                <div>
                  <div className="font-bold text-brand-yellow text-lg leading-tight">4.4★</div>
                  <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('hero.rating')}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-red/20 flex items-center justify-center">
                  <Store className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <div className={`font-bold text-lg leading-tight ${isDark ? 'text-white' : 'text-brand-black'}`}>25</div>
                  <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('hero.outlets')}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <div className={`font-bold text-lg leading-tight ${isDark ? 'text-white' : 'text-brand-black'}`}>5</div>
                  <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('hero.cities')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Food Image Slider */}
          <div
            className={`relative transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
          >
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-brand-red/20 blur-3xl animate-pulse" />

            {/* Main image container */}
            <div className="relative z-10 animate-float">
              <div className={`rounded-3xl overflow-hidden shadow-2xl border ${isDark ? 'border-white/10' : 'border-black/5'} relative`}>
                {/* Image slider */}
                <div className="relative w-full h-80 md:h-96">
                  {heroImages.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`Olive Fried Chicken ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    />
                  ))}
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-red/30 via-transparent to-transparent" />

                {/* Slide indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white w-6' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Floating badge - top left */}
              <div className={`absolute -top-4 -left-4 glass-card rounded-2xl px-4 py-3 shadow-card ${isDark ? '' : 'bg-white/90'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-brand-yellow rounded-full flex items-center justify-center text-sm">🍗</div>
                  <div>
                    <div className={`text-xs font-bold ${isDark ? 'text-white' : 'text-brand-black'}`}>Super Crispy</div>
                    <div className="text-xs text-brand-red font-semibold">Best Seller</div>
                  </div>
                </div>
              </div>

              {/* Floating badge - bottom right */}
              <div className={`absolute -bottom-4 -right-4 glass-card rounded-2xl px-4 py-3 shadow-card ${isDark ? '' : 'bg-white/90'}`}>
                <div className="flex items-center gap-2">
                  <div className="text-2xl">⭐</div>
                  <div>
                    <div className={`text-xs font-bold ${isDark ? 'text-white' : 'text-brand-black'}`}>4.4 / 5.0</div>
                    <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>1k+ Reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce-slow">
        <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Scroll</div>
        <ChevronDown className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Globe } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { key: 'nav.about', href: '#about' },
    { key: 'nav.menu', href: '#menu' },
    { key: 'nav.owners', href: '#owners' },
    { key: 'nav.history', href: '#history' },
    { key: 'nav.locations', href: '#locations' },
    { key: 'nav.contact', href: '#contact' },
  ];

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-brand-black/95 shadow-lg backdrop-blur-md border-b border-white/5'
            : 'bg-white/95 shadow-lg backdrop-blur-md border-b border-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center shadow-red-glow group-hover:scale-110 transition-transform duration-200">
              <span className="text-white font-display font-bold text-sm">OFC</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-bold text-sm leading-tight text-brand-red">OLIVE</span>
              <span className={`font-display font-bold text-xs leading-tight ${isDark ? 'text-white' : 'text-brand-black'}`}>FRIED CHICKEN</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <button
                key={link.key}
                onClick={() => handleNav(link.href)}
                className={`nav-link text-sm font-medium ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-brand-black'}`}
              >
                {t(link.key)}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                isDark
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-black/5 text-brand-black hover:bg-black/10'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? '🇮🇩 ID' : '🇺🇸 EN'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                isDark
                  ? 'bg-white/10 text-yellow-400 hover:bg-white/20'
                  : 'bg-black/5 text-brand-black hover:bg-black/10'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Order Button */}
            <button
              onClick={() => handleNav('#menu')}
              className="hidden sm:flex btn-primary text-sm px-4 py-2 rounded-full"
            >
              {t('nav.order')}
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                isDark ? 'text-white hover:bg-white/10' : 'text-brand-black hover:bg-black/10'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } ${isDark ? 'bg-brand-black/98 border-b border-white/10' : 'bg-white/98 border-b border-black/10'}`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <button
              key={link.key}
              onClick={() => handleNav(link.href)}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isDark ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-brand-black'
              }`}
            >
              {t(link.key)}
            </button>
          ))}
          <button
            onClick={() => handleNav('#menu')}
            className="mt-2 btn-primary justify-center"
          >
            {t('nav.order')}
          </button>
        </div>
      </div>
    </nav>
  );
}

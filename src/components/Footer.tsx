import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Instagram, MapPin, Store, Star, ChevronUp } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const { isDark } = useTheme();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navLinks = [
    { labelKey: 'nav.about', href: '#about' },
    { labelKey: 'nav.owners', href: '#owners' },
    { labelKey: 'nav.history', href: '#history' },
    { labelKey: 'nav.locations', href: '#locations' },
    { labelKey: 'nav.contact', href: '#contact' },
  ];

  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={`${isDark ? 'bg-brand-black border-t border-white/5' : 'bg-gray-900 border-t border-black/5'}`}>
      {/* Main footer */}
      <div className="container-max px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shadow-red-glow">
                <span className="text-white font-display font-bold text-sm">OFC</span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-sm leading-tight">OLIVE</div>
                <div className="font-display font-bold text-white/60 text-xs leading-tight">FRIED CHICKEN</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">{t('footer.tagline')}</p>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
              <span className="text-gray-400 text-xs">{t('footer.rating')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t('footer.links')}</h4>
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <button
                  key={link.labelKey}
                  onClick={() => handleNav(link.href)}
                  className="text-gray-400 hover:text-white text-sm text-left transition-colors"
                >
                  {t(link.labelKey)}
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t('footer.info')}</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span className="text-gray-400 text-sm">{t('footer.outlets.count')}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">{t('footer.service.cities')}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{t('footer.follow')}</h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/olivefriedchicken.kak"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-white text-sm font-semibold group-hover:text-brand-yellow transition-colors">@olivefriedchicken.kak</div>
                  <div className="text-gray-500 text-xs">Official Account</div>
                </div>
              </a>
              <a
                href="https://www.instagram.com/karenchickenbyolive"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-white text-sm font-semibold group-hover:text-brand-yellow transition-colors">@karenchickenbyolive</div>
                  <div className="text-gray-500 text-xs">Karen Chicken by Olive</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-gray-500 text-xs">{t('footer.copyright')}</p>
            <p className="text-gray-600 text-xs mt-0.5">{t('footer.made')}</p>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center hover:bg-brand-red-dark transition-colors shadow-red-glow hover:shadow-none"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}

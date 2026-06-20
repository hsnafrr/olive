import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { MapPin, Clock, ExternalLink, Phone } from 'lucide-react';

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

interface Location {
  name: string;
  area: string;
  city: 'yogyakarta' | 'solo' | 'semarang' | 'kebumen';
  mapsUrl: string;
}

const locations: Location[] = [
  // KOTA YOGYAKARTA
  { name: 'Olive Demangan', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/m7hSJRgnYq63aR8Y9' },
  { name: 'Olive Taman Siswa', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/YnFoz9375DJeWVzC9' },
  { name: 'Olive Gamping', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/yirW3wk876g3yyCH9' },
  { name: 'Olive Letjen Suprapto', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/NTrowrc459hdCd147' },
  { name: 'Olive Karang Wuni', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/NMpQ9yP4RHq3j4Fi9' },
  { name: 'Olive Kalasan', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/t7sEtbgMoUhxdeMYA' },
  { name: 'Olive Rejodani', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/B2kR6N9aV2eUiwa96' },
  { name: 'Olive Jakal', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/Bfc4wqKGQ4iUsccp9' },
  { name: 'Olive Denggung', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/JrdmkZYfo12nNgqy8' },
  { name: 'Olive Melikan Lor', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/m4rgGa1pmHbmJJzT9' },
  { name: 'Olive Barongan Imogiri', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/4QYDUXmfNLHTVzto8' },
  { name: 'Olive Sudiro Husodo', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/weuqdcjWJ2CfKqtf8' },
  { name: 'Olive Ganjuran', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/33yg727VzsjFBdHQ6' },
  { name: 'Olive Jejeran', area: 'Kota Yogyakarta', city: 'yogyakarta', mapsUrl: 'https://maps.app.goo.gl/f8v3uj3JQaVYg3Vi8' },

  // KOTA SOLO
  { name: 'Olive Kartika', area: 'Kota Solo', city: 'solo', mapsUrl: 'https://maps.app.goo.gl/vfp9EshwHFdeZSH26' },
  { name: 'Olive ISI Solo', area: 'Kota Solo', city: 'solo', mapsUrl: 'https://maps.app.goo.gl/j4TqaP2qG2Msnkjj8' },
  { name: 'Olive Kartasura', area: 'Kota Solo', city: 'solo', mapsUrl: 'https://maps.app.goo.gl/jrJFTZkSLVyBGUoh6' },
  { name: 'Olive Sukoharjo', area: 'Kota Solo', city: 'solo', mapsUrl: 'https://maps.app.goo.gl/rRC5WUewogp89NJt8' },
  { name: 'Olive Kauman', area: 'Kota Solo', city: 'solo', mapsUrl: 'https://maps.app.goo.gl/kJM43M4exiFpVinv5' },

  // KOTA SEMARANG
  { name: 'Olive Gajahmungkur', area: 'Kota Semarang', city: 'semarang', mapsUrl: 'https://maps.app.goo.gl/AQ3fWWnVdVb51t8bA' },
  { name: 'Olive Tembalang', area: 'Kota Semarang', city: 'semarang', mapsUrl: 'https://maps.app.goo.gl/fEoTxHjaJjxr9rc96' },
  { name: 'Olive Pedurungan', area: 'Kota Semarang', city: 'semarang', mapsUrl: 'https://maps.app.goo.gl/vySZHh37EfSKNggV6' },
  { name: 'Olive Banjarsari', area: 'Kota Semarang', city: 'semarang', mapsUrl: 'https://maps.app.goo.gl/7roVfDL1y4WPUS8JA' },
  { name: 'Olive Mijen', area: 'Kota Semarang', city: 'semarang', mapsUrl: 'https://maps.app.goo.gl/BUqaNruyAV2n6BEd6' },

  // KOTA KEBUMEN
  { name: 'Olive Pemuda', area: 'Kota Kebumen', city: 'kebumen', mapsUrl: 'https://maps.app.goo.gl/LUqiyQaM11QHf2ZV9' },
];

const cityColors: Record<string, string> = {
  yogyakarta: 'text-brand-red bg-brand-red/10',
  solo: 'text-brand-yellow bg-brand-yellow/10',
  semarang: 'text-blue-400 bg-blue-400/10',
  kebumen: 'text-green-400 bg-green-400/10',
};

const cityLabels: Record<string, string> = {
  yogyakarta: 'Yogyakarta',
  solo: 'Solo',
  semarang: 'Semarang',
  kebumen: 'Kebumen',
};

export default function Locations() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();
  const [filter, setFilter] = useState<'all' | 'yogyakarta' | 'solo' | 'semarang' | 'kebumen'>('all');

  const filtered = filter === 'all' ? locations : locations.filter(l => l.city === filter);

  const filters = [
    { key: 'all', labelKey: 'locations.filter.all' },
    { key: 'yogyakarta', labelKey: 'locations.filter.yogyakarta' },
    { key: 'solo', labelKey: 'locations.filter.solo' },
    { key: 'semarang', labelKey: 'locations.filter.semarang' },
    { key: 'kebumen', labelKey: 'locations.filter.kebumen' },
  ] as const;

  return (
    <section id="locations" ref={ref} className="section-padding">
      <div className="container-max">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="section-subtitle">{t('locations.subtitle')}</p>
          <h2 className={`section-title mb-4 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('locations.title')}</h2>
          <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('locations.desc')}</p>
        </div>

        {/* Filters */}
        <div className={`flex flex-wrap gap-2 mb-8 justify-center transition-all duration-700 delay-100 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                filter === f.key
                  ? 'bg-brand-red text-white shadow-red-glow'
                  : isDark
                    ? 'bg-white/10 text-gray-300 hover:bg-white/15'
                    : 'bg-white text-gray-600 hover:bg-brand-red/10 hover:text-brand-red border border-black/5'
              }`}
            >
              {t(f.labelKey)}
              <span className={`ml-1.5 text-xs ${filter === f.key ? 'text-white/70' : isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                ({f.key === 'all' ? locations.length : locations.filter(l => l.city === f.key).length})
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((loc, i) => (
            <div
              key={loc.name}
              className={`card-hover rounded-2xl p-5 border transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}
              style={{ transitionDelay: `${Math.min(i, 8) * 40}ms` }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${cityColors[loc.city]}`}>
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className={`font-semibold text-sm leading-tight ${isDark ? 'text-white' : 'text-brand-black'}`}>{loc.name}</h3>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{loc.area}</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${cityColors[loc.city]}`}>
                  {cityLabels[loc.city]}
                </span>
              </div>

              <div className={`flex items-center gap-2 text-xs mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{t('locations.hours')}</span>
              </div>

              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isDark
                    ? 'bg-brand-red/20 text-brand-red hover:bg-brand-red hover:text-white'
                    : 'bg-brand-red/10 text-brand-red hover:bg-brand-red hover:text-white'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {t('locations.maps')}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

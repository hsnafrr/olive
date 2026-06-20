import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const timelineEvents = [
  { year: '2011', titleKey: 'history.2011.title', descKey: 'history.2011.desc', color: 'bg-brand-red', shadow: 'shadow-red-glow' },
  { year: '2013', titleKey: 'history.2013.title', descKey: 'history.2013.desc', color: 'bg-brand-yellow', shadow: 'shadow-yellow-glow' },
  { year: '2017', titleKey: 'history.2017.title', descKey: 'history.2017.desc', color: 'bg-brand-red', shadow: 'shadow-red-glow' },
  { year: '2020', titleKey: 'history.2020.title', descKey: 'history.2020.desc', color: 'bg-brand-yellow', shadow: 'shadow-yellow-glow' },
  { year: '2025', titleKey: 'history.2025.title', descKey: 'history.2025.desc', color: 'bg-brand-red', shadow: 'shadow-red-glow' },
];

export default function History() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();

  return (
    <section
      id="history"
      ref={ref}
      className={`section-padding ${isDark ? 'bg-brand-black-soft' : 'bg-gray-50'}`}
    >
      <div className="container-max">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="section-subtitle">{t('history.subtitle')}</p>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('history.title')}</h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-red via-brand-yellow to-brand-red opacity-30 hidden md:block" />

          <div className="flex flex-col gap-8">
            {timelineEvents.map((event, i) => (
              <div
                key={event.year}
                className={`relative flex items-center gap-6 md:gap-0 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Card */}
                <div className="flex-1 md:px-8">
                  <div className={`card-hover rounded-2xl overflow-hidden border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
                    <div className="p-5">
                      <div className={`text-xs font-bold mb-1 ${i % 2 === 0 ? 'text-brand-red' : 'text-brand-yellow'}`}>{event.year}</div>
                      <h3 className={`font-display font-bold text-base mb-2 ${isDark ? 'text-white' : 'text-brand-black'}`}>
                        {t(event.titleKey)}
                      </h3>
                      <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {t(event.descKey)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 ${event.color} rounded-full items-center justify-center ${event.shadow} z-10 flex-shrink-0`}>
                  <span className="text-white font-display font-bold text-xs">{event.year.slice(-2)}</span>
                </div>

                {/* Empty side */}
                <div className="hidden md:block flex-1 md:px-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

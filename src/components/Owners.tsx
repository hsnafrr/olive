import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function Owners() {
  const { t, lang } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();

  const owners = [
    {
      name: 'Kunardi Sastrawijaya',
      roleKey: 'owners.kunardi.role',
      bioKey: 'owners.kunardi.bio',
      accent: 'brand-red',
      facts: lang === 'id'
        ? ['Pernah hidup dengan Rp1.000/hari', 'Terjun ke bisnis ayam goreng tepung', 'Visioner brand Olive Fried Chicken']
        : ['Once lived on Rp1,000/day', 'Entered the fried chicken business', 'Visionary behind Olive Fried Chicken'],
    },
    {
      name: 'Aurora Sri Rahayu',
      roleKey: 'owners.aurora.role',
      bioKey: 'owners.aurora.bio',
      accent: 'brand-yellow',
      facts: lang === 'id'
        ? ['Lahir ~1980', 'Manajemen, Univ. Sanata Dharma', 'Menjaga kualitas sejak 2011']
        : ['Born ~1980', 'Management, Sanata Dharma Univ.', 'Maintaining quality since 2011'],
    },
  ];

  return (
    <section id="owners" ref={ref} className="section-padding">
      <div className="container-max">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="section-subtitle">{t('owners.subtitle')}</p>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('owners.title')}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {owners.map((owner, i) => (
            <div
              key={owner.name}
              className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={`card-hover rounded-3xl overflow-hidden border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
                {/* Content */}
                <div className="p-6">
                  {/* Name and Role */}
                  <div className="mb-4">
                    <h3 className="font-display font-bold text-xl mb-1">{owner.name}</h3>
                    <span className={`text-sm font-semibold ${i === 0 ? 'text-brand-red' : 'text-brand-yellow'}`}>
                      {t(owner.roleKey)}
                    </span>
                  </div>

                  {/* Bio */}
                  <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {t(owner.bioKey)}
                  </p>

                  {/* Key facts */}
                  <div className="flex flex-col gap-2">
                    {owner.facts.map((fact, fi) => (
                      <div key={fi} className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-brand-red' : 'bg-brand-yellow'}`} />
                        <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{fact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

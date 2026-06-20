import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Clock, Award, MapPin, Star } from 'lucide-react';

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

const stats = [
  { icon: Clock, value: '2011', labelKey: 'about.since', color: 'text-brand-red', bg: 'bg-brand-red/10' },
  { icon: Star, value: '25', labelKey: 'about.outlets', color: 'text-brand-yellow', bg: 'bg-brand-yellow/10' },
  { icon: Award, value: '4.4★', labelKey: 'about.rating', color: 'text-brand-red', bg: 'bg-brand-red/10' },
  { icon: MapPin, value: '5', labelKey: 'about.cities', color: 'text-brand-yellow', bg: 'bg-brand-yellow/10' },
];

export default function About() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();

  return (
    <section id="about" ref={ref} className="section-padding">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative">
              {/* Background blob */}
              <div className="absolute -inset-4 bg-brand-red/10 rounded-3xl blur-xl" />
              <div className={`relative rounded-3xl overflow-hidden shadow-2xl border ${isDark ? 'border-white/10' : 'border-black/5'}`}>
                <img
                  src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Olive Fried Chicken - Restaurant"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-black/40 to-transparent" />
                {/* Slogan overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-2xl px-5 py-4">
                    <div className="text-white font-display font-bold text-xl">{t('about.slogan')}</div>
                    <div className="text-white/70 text-sm mt-1">Olive Fried Chicken — Since 2011</div>
                  </div>
                </div>
              </div>

              {/* Decorative second image */}
              <div className={`absolute -bottom-6 -right-6 w-40 h-40 rounded-2xl overflow-hidden border-4 ${isDark ? 'border-brand-black' : 'border-white'} shadow-xl`}>
                <img
                  src="https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Food detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <p className="section-subtitle">{t('about.subtitle')}</p>
            <h2 className={`section-title mb-6 ${isDark ? 'text-white' : 'text-brand-black'}`}>
              {t('about.title')}
            </h2>
            <p className={`text-base md:text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('about.desc')}
            </p>

            {/* Vision Box */}
            <div className={`rounded-2xl p-5 mb-8 border ${isDark ? 'bg-brand-red/10 border-brand-red/20' : 'bg-brand-red/5 border-brand-red/15'}`}>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-brand-red mb-1">{t('about.vision')}</div>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{t('about.vision.text')}</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.labelKey}
                  className={`card-hover rounded-2xl p-4 border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className={`font-display font-bold text-2xl ${stat.color} mb-1`}>{stat.value}</div>
                  <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t(stat.labelKey)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

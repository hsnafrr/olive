import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Gift, Star, ArrowRight, Trophy, Zap } from 'lucide-react';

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

export default function Loyalty() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();

  const steps = [
    { icon: Star, titleKey: 'loyalty.step1.title', descKey: 'loyalty.step1.desc', step: '01' },
    { icon: Zap, titleKey: 'loyalty.step2.title', descKey: 'loyalty.step2.desc', step: '02' },
    { icon: Trophy, titleKey: 'loyalty.step3.title', descKey: 'loyalty.step3.desc', step: '03' },
  ];

  return (
    <section
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1a0505 0%, #0d0d0d 50%, #1a0a00 100%)'
          : 'linear-gradient(135deg, #fff8f8 0%, #fffbf0 50%, #fff 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl" />

      <div className="container-max relative">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-yellow/20 border border-brand-yellow/30 mb-4">
              <Gift className="w-4 h-4 text-brand-yellow" />
              <span className="text-brand-yellow font-semibold text-sm">{t('loyalty.subtitle')}</span>
            </div>
            <h2 className={`section-title mb-4 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('loyalty.title')}</h2>
            <p className={`text-base max-w-lg mx-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('loyalty.desc')}</p>
          </div>

          {/* Steps */}
          <div className={`grid md:grid-cols-3 gap-6 mb-10 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {steps.map((step, i) => (
              <div key={step.titleKey} className="relative">
                <div className={`rounded-3xl p-6 border text-center card-hover ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
                  {/* Step number */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-red rounded-full text-white text-xs font-bold">
                    {step.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-brand-yellow/20 flex items-center justify-center mx-auto mb-4 mt-2">
                    <step.icon className="w-7 h-7 text-brand-yellow" />
                  </div>
                  <h3 className={`font-display font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t(step.titleKey)}</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t(step.descKey)}</p>
                </div>
                {/* Arrow between steps */}
                {i < 2 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-brand-red items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className={`text-center transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-base px-10 py-4 shadow-red-glow"
            >
              <Gift className="w-5 h-5" />
              {t('loyalty.cta')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

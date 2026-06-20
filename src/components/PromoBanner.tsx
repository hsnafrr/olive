import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { X, Tag } from 'lucide-react';

function useCountdown(targetDate: Date) {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return time;
}

export default function PromoBanner() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const [dismissed, setDismissed] = useState(false);

  const target = new Date();
  target.setDate(target.getDate() + 7);
  const { days, hours, minutes, seconds } = useCountdown(target);

  if (dismissed) return null;

  const units = [
    { val: days, key: 'promo.days' },
    { val: hours, key: 'promo.hours' },
    { val: minutes, key: 'promo.minutes' },
    { val: seconds, key: 'promo.seconds' },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-brand-red via-brand-red-dark to-brand-red">
      {/* Background shimmer */}
      <div className="absolute inset-0 opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)', backgroundSize: '200% 100%', animation: 'shimmer 3s linear infinite' }} />

      <div className="container-max px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Tag className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <span className="text-white font-bold text-sm mr-2">{t('promo.title')}</span>
              <span className="text-white/80 text-xs hidden sm:inline">{t('promo.desc')}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white/80 text-xs hidden md:block">{t('promo.countdown')}</span>
            <div className="flex items-center gap-1">
              {units.map((u, i) => (
                <React.Fragment key={u.key}>
                  <div className="text-center">
                    <div className="bg-white/20 rounded-lg px-2 py-1 min-w-[2.2rem]">
                      <span className="text-white font-bold text-sm tabular-nums animate-count-down">
                        {String(u.val).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="text-white/60 text-[9px] mt-0.5">{t(u.key)}</div>
                  </div>
                  {i < 3 && <span className="text-white/60 font-bold text-sm mb-3">:</span>}
                </React.Fragment>
              ))}
            </div>
            <button
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden sm:flex items-center gap-1 bg-white text-brand-red px-4 py-1.5 rounded-full text-xs font-bold hover:bg-brand-yellow hover:text-brand-black transition-colors whitespace-nowrap"
            >
              {t('promo.cta')}
            </button>
          </div>

          <button
            onClick={() => setDismissed(true)}
            className="text-white/60 hover:text-white transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

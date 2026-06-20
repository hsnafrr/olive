import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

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

const reviews = [
  {
    name: 'Ahmad Rizky',
    source: 'Google Maps',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
    textId: 'Ayam goreng crispy terenak di Yogyakarta! Sudah lebih dari 1.000 reviews positif. Harga terjangkau, rasa tidak kalah dengan brand global.',
    textEn: 'The best crispy fried chicken in Yogyakarta! Over 1,000 positive reviews. Affordable price, taste no less than global brands.',
  },
  {
    name: 'Kuliner Jogja Review',
    source: 'Instagram',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=100',
    textId: 'Bukan oleh-oleh biasa, tapi ikon kuliner Jogja. Rasa ayamnya super crispy dan pedas asli bikin ketagihan. Best seller sambal pedas, bikin mandi keringat!',
    textEn: 'Not just an ordinary souvenir, but a Jogja culinary icon. The chicken is super crispy and genuinely spicy — addicting. Best seller chili sauce, makes you sweat!',
  },
  {
    name: 'Dinda Maharani',
    source: 'IDN Times',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=100',
    textId: 'Penolong mahasiswa saat tanggal tua! Cocok banget buat yang suka kuliner enak dan murah di Jogja. Harga terjangkau, porsi pas.',
    textEn: 'A lifesaver for students at the end of the month! Perfect for those who love good and cheap food in Jogja. Affordable price, right portion.',
  },
  {
    name: 'Budi Santoso',
    source: 'Lemon8',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
    textId: 'Rasa ayamnya super crispy dan pedas asli bikin ketagihan. Lebih dari 120 ulasan pengunjung positif. Wajib dicoba kalau ke Jogja!',
    textEn: 'The chicken is super crispy and genuinely spicy — absolutely addicting. Over 120 positive visitor reviews. A must-try when visiting Jogja!',
  },
  {
    name: 'Sari Dewi',
    source: 'Google Maps',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=100',
    textId: 'Sudah langganan sejak kuliah di Jogja. Rasa konsisten dari tahun ke tahun. Harga mahasiswa, kualitas premium!',
    textEn: 'I\'ve been a regular since my college days in Jogja. Consistent taste year after year. Student price, premium quality!',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < count ? 'star-filled fill-brand-yellow' : 'star-empty'}`} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { t, lang } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent(c => (c + 1) % reviews.length);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`section-padding ${isDark ? 'bg-brand-black-soft' : 'bg-gray-50'}`}
    >
      <div className="container-max">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="section-subtitle">{t('testimonials.subtitle')}</p>
          <h2 className={`section-title mb-6 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('testimonials.title')}</h2>

          {/* Rating summary */}
          <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/10">
            <div className="text-center">
              <div className="font-display font-bold text-3xl text-brand-yellow">4.4</div>
              <Stars count={4} />
              <div className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('testimonials.rating.text')}</div>
            </div>
            <div className={`w-px h-12 ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />
            <div className="text-center">
              <div className={`font-bold text-xl ${isDark ? 'text-white' : 'text-brand-black'}`}>1,000+</div>
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('testimonials.reviews.count')}</div>
              <div className="text-xs text-brand-red font-semibold">{t('testimonials.source')}</div>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative max-w-3xl mx-auto">
            <div className={`rounded-3xl p-8 md:p-10 border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
              <Quote className="w-10 h-10 text-brand-red/30 mb-4" />
              <p className={`text-lg md:text-xl leading-relaxed italic mb-8 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                "{lang === 'id' ? reviews[current].textId : reviews[current].textEn}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={reviews[current].avatar}
                    alt={reviews[current].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-red/20"
                  />
                  <div>
                    <div className={`font-semibold ${isDark ? 'text-white' : 'text-brand-black'}`}>{reviews[current].name}</div>
                    <div className="flex items-center gap-2">
                      <Stars count={reviews[current].rating} />
                      <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>via {reviews[current].source}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prev}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-brand-black hover:bg-brand-red hover:text-white shadow-card'}`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-brand-red' : 'w-2 h-2 bg-brand-red/30 hover:bg-brand-red/60'}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-white text-brand-black hover:bg-brand-red hover:text-white shadow-card'}`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini review cards */}
        <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-10 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {reviews.map((r, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                i === current
                  ? 'border-brand-red bg-brand-red/10'
                  : isDark
                    ? 'border-white/5 bg-brand-black-card hover:border-white/20'
                    : 'border-black/5 bg-white hover:border-brand-red/30 shadow-card'
              }`}
            >
              <Stars count={r.rating} />
              <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {lang === 'id' ? r.textId : r.textEn}
              </p>
              <p className={`text-xs font-semibold mt-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{r.name}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

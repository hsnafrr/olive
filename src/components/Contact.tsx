import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { MapPin, Clock, Instagram, Send, CheckCircle, ExternalLink } from 'lucide-react';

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

export default function Contact() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const scrollToLocations = () => {
    document.querySelector('#locations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red ${
    isDark
      ? 'bg-brand-black border-white/10 text-white placeholder-gray-500'
      : 'bg-gray-50 border-black/10 text-brand-black placeholder-gray-400'
  }`;

  return (
    <section id="contact" ref={ref} className="section-padding">
      <div className="container-max">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="section-subtitle">{t('contact.subtitle')}</p>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('contact.title')}</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info Side */}
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Info cards */}
            <div className="flex flex-col gap-4 mb-8">
              {/* Find Us - Link to Locations */}
              <button
                onClick={scrollToLocations}
                className={`rounded-2xl p-5 border flex items-start gap-4 text-left w-full transition-all duration-200 hover:scale-[1.02] ${isDark ? 'bg-brand-black-card border-white/5 hover:border-brand-red/30' : 'bg-white border-black/5 shadow-card hover:border-brand-red/30'}`}
              >
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand-red" />
                </div>
                <div className="flex-1">
                  <div className={`font-semibold text-sm mb-1 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('contact.findUs')}</div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('contact.findUs.value')}</p>
                </div>
                <ExternalLink className={`w-4 h-4 flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
              </button>

              {/* Hours */}
              <div className={`rounded-2xl p-5 border flex items-start gap-4 ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
                <div className="w-10 h-10 rounded-xl bg-brand-yellow/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <div className={`font-semibold text-sm mb-1 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('contact.hours')}</div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('contact.hours.value')}</p>
                </div>
              </div>

              {/* Social */}
              <div className={`rounded-2xl p-5 border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
                <div className={`font-semibold text-sm mb-3 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('contact.social')}</div>
                <div className="flex flex-col gap-2">
                  {[
                    { handle: '@olivefriedchicken.kak', label: 'Official Instagram', url: 'https://www.instagram.com/olivefriedchicken.kak' },
                    { handle: '@karenchickenbyolive', label: 'Karen Chicken by Olive', url: 'https://www.instagram.com/karenchickenbyolive' },
                  ].map(social => (
                    <a
                      key={social.handle}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'}`}
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center">
                        <Instagram className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-brand-black'}`}>{social.handle}</div>
                        <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{social.label}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className={`rounded-3xl p-6 md:p-8 border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className={`font-bold text-xl mb-2 ${isDark ? 'text-white' : 'text-brand-black'}`}>
                    {t('contact.form.success').split('!')[0]}!
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {t('contact.form.success').split('! ')[1]}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t('contact.form.name')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t('contact.form.placeholder.name')}
                      required
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t('contact.form.placeholder.email')}
                      required
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t('contact.form.placeholder.phone')}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {t('contact.form.message')} *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t('contact.form.placeholder.message')}
                      rows={5}
                      required
                      className={`${inputCls} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                    {t('contact.form.submit')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

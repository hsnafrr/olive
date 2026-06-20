import React, { useRef, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { ShoppingCart, Star, Flame } from 'lucide-react';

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

interface MenuItem {
  name: string;
  nameEn: string;
  price: string;
  category: string;
  badge?: 'popular' | 'new' | 'best';
  desc?: string;
  descEn?: string;
}

const menuData: MenuItem[] = [
  // Dine In - Paket Teh
  { name: 'Teh Satu', nameEn: 'Tea Package One', price: 'Rp8.000', category: 'dine', badge: undefined, desc: 'Sayap + Nasi + Teh', descEn: 'Wing + Rice + Tea' },
  { name: 'Teh Dua', nameEn: 'Tea Package Two', price: 'Rp10.000', category: 'dine', badge: 'popular', desc: 'Paha Bawah + Nasi + Teh', descEn: 'Lower Thigh + Rice + Tea' },
  { name: 'Teh Tiga', nameEn: 'Tea Package Three', price: 'Rp15.000', category: 'dine', badge: undefined, desc: 'Dada + Nasi + Teh', descEn: 'Breast + Rice + Tea' },
  { name: 'Teh Empat', nameEn: 'Tea Package Four', price: 'Rp13.000', category: 'dine', badge: undefined, desc: 'Dada Lembut + Nasi + Teh', descEn: 'Soft Breast + Rice + Tea' },
  { name: 'Teh Lima', nameEn: 'Tea Package Five', price: 'Rp15.000', category: 'dine', badge: undefined, desc: 'Paha Atas + Nasi + Teh', descEn: 'Upper Thigh + Rice + Tea' },
  { name: 'Taro Satu', nameEn: 'Taro Package One', price: 'Rp11.000', category: 'dine', badge: undefined, desc: 'Sayap + Nasi + Taro', descEn: 'Wing + Rice + Taro' },
  { name: 'Taro Dua', nameEn: 'Taro Package Two', price: 'Rp14.000', category: 'dine', badge: 'best', desc: 'Paha Bawah + Nasi + Taro', descEn: 'Lower Thigh + Rice + Taro' },
  { name: 'Taro Tiga', nameEn: 'Taro Package Three', price: 'Rp18.000', category: 'dine', badge: undefined, desc: 'Dada + Nasi + Taro', descEn: 'Breast + Rice + Taro' },

  // Chicken Only
  { name: 'Sayap', nameEn: 'Wing', price: 'Rp7.000', category: 'chicken', badge: undefined, desc: 'Ayam goreng krispi bagian sayap', descEn: 'Crispy fried chicken wing' },
  { name: 'Paha Bawah', nameEn: 'Lower Thigh', price: 'Rp9.000', category: 'chicken', badge: 'popular', desc: 'Ayam goreng krispi bagian paha', descEn: 'Crispy fried chicken lower thigh' },
  { name: 'Dada', nameEn: 'Breast', price: 'Rp13.000', category: 'chicken', badge: 'best', desc: 'Ayam goreng krispi bagian dada', descEn: 'Crispy fried chicken breast' },
  { name: 'Dada Lembut', nameEn: 'Soft Breast', price: 'Rp11.000', category: 'chicken', badge: undefined, desc: 'Dada ayam bertekstur lembut', descEn: 'Tender chicken breast' },
  { name: 'Paha Atas', nameEn: 'Upper Thigh', price: 'Rp13.000', category: 'chicken', badge: undefined, desc: 'Ayam goreng krispi paha atas', descEn: 'Crispy fried chicken upper thigh' },

  // Side Items
  { name: 'Beef Burger', nameEn: 'Beef Burger', price: 'Rp10.000', category: 'side', badge: 'popular', desc: 'Burger daging sapi lezat', descEn: 'Delicious beef burger' },
  { name: 'Beef Burger Keju', nameEn: 'Cheese Beef Burger', price: 'Rp13.000', category: 'side', badge: 'best', desc: 'Burger daging sapi dengan keju', descEn: 'Beef burger with cheese' },
  { name: 'Kentang Goreng', nameEn: 'French Fries', price: 'Rp8.000', category: 'side', badge: undefined, desc: 'Kentang goreng renyah', descEn: 'Crispy french fries' },
  { name: 'Spaghetti', nameEn: 'Spaghetti', price: 'Rp8.000', category: 'side', badge: 'new', desc: 'Spaghetti dengan saus lezat', descEn: 'Spaghetti with delicious sauce' },
  { name: 'Chicken Steak', nameEn: 'Chicken Steak', price: 'Rp14.000', category: 'side', badge: undefined, desc: 'Steak ayam dengan saus spesial', descEn: 'Chicken steak with special sauce' },
  { name: 'Nasi Goreng', nameEn: 'Fried Rice', price: 'Rp5.500', category: 'side', badge: undefined, desc: 'Nasi goreng spesial Olive', descEn: 'Olive special fried rice' },

  // Drinks
  { name: 'Soft Drink', nameEn: 'Soft Drink', price: 'Rp4.000', category: 'drinks', badge: undefined, desc: 'Minuman soda menyegarkan', descEn: 'Refreshing soda drink' },
  { name: 'Milo', nameEn: 'Milo', price: 'Rp5.000', category: 'drinks', badge: 'popular', desc: 'Susu coklat malt Milo', descEn: 'Milo chocolate malt drink' },
  { name: 'Es Teh', nameEn: 'Iced Tea', price: 'Rp4.000', category: 'drinks', badge: 'best', desc: 'Es teh manis segar', descEn: 'Fresh sweet iced tea' },
  { name: 'Milku', nameEn: 'Milku', price: 'Rp4.000', category: 'drinks', badge: undefined, desc: 'Susu segar kemasan Milku', descEn: 'Fresh packaged Milku milk' },
  { name: 'Air Mineral Botol', nameEn: 'Mineral Water (Bottle)', price: 'Rp4.000', category: 'drinks', badge: undefined, desc: 'Air mineral botol', descEn: 'Bottled mineral water' },

  // Takeaway
  { name: 'Nasi Sayap', nameEn: 'Wing + Rice (Takeaway)', price: 'Rp8.000', category: 'takeaway', badge: undefined, desc: 'Sayap + Nasi putih', descEn: 'Wing + White rice' },
  { name: 'Nasi Paha Bawah', nameEn: 'Lower Thigh + Rice', price: 'Rp10.000', category: 'takeaway', badge: 'popular', desc: 'Paha Bawah + Nasi putih', descEn: 'Lower Thigh + White rice' },
  { name: 'Nasi Dada', nameEn: 'Breast + Rice', price: 'Rp15.000', category: 'takeaway', badge: 'best', desc: 'Dada + Nasi putih', descEn: 'Breast + White rice' },
  { name: 'Nasi Sayap + Es Teh', nameEn: 'Wing + Rice + Iced Tea', price: 'Rp10.000', category: 'takeaway', badge: undefined, desc: 'Sayap + Nasi + Es Teh', descEn: 'Wing + Rice + Iced Tea' },
  { name: 'Nasi Dada + Milku', nameEn: 'Breast + Rice + Milku', price: 'Rp18.000', category: 'takeaway', badge: undefined, desc: 'Dada + Nasi + Milku', descEn: 'Breast + Rice + Milku' },

  // Extras
  { name: 'Sambal Bawang', nameEn: 'Garlic Chili Sauce', price: 'Rp4.000', category: 'extra', badge: 'popular', desc: 'Sambal bawang pedas khas Olive', descEn: 'Olive signature garlic chili sauce' },
  { name: 'Geprek', nameEn: 'Geprek (Smashed)', price: 'Rp4.000', category: 'extra', badge: 'best', desc: 'Ayam geprek extra pedas', descEn: 'Extra spicy smashed chicken' },
];

const tabs = [
  { key: 'dine', label: 'menu.tab.dine' },
  { key: 'chicken', label: 'menu.tab.chicken' },
  { key: 'side', label: 'menu.tab.side' },
  { key: 'drinks', label: 'menu.tab.drinks' },
  { key: 'takeaway', label: 'menu.tab.takeaway' },
  { key: 'extra', label: 'menu.tab.extra' },
];

const badgeConfig = {
  popular: { label: 'menu.popular', class: 'bg-brand-yellow/20 text-brand-yellow-dark' },
  new: { label: 'menu.new', class: 'bg-green-500/20 text-green-400' },
  best: { label: 'menu.best', class: 'bg-brand-red/20 text-brand-red' },
};

function MenuCard({ item, isDark, t, lang }: { item: MenuItem; isDark: boolean; t: (k: string) => string; lang: string }) {
  const [added, setAdded] = useState(false);
  const name = lang === 'en' ? item.nameEn : item.name;
  const desc = lang === 'en' ? item.descEn : item.desc;

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className={`card-hover rounded-2xl overflow-hidden border ${isDark ? 'bg-brand-black-card border-white/5' : 'bg-white border-black/5 shadow-card'}`}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className={`font-semibold text-sm leading-tight ${isDark ? 'text-white' : 'text-brand-black'}`}>{name}</h3>
          {item.badge && (
            <div className={`menu-badge ${badgeConfig[item.badge].class}`}>
              {item.badge === 'popular' && <Flame className="w-3 h-3 mr-1" />}
              {item.badge === 'best' && <Star className="w-3 h-3 mr-1 fill-current" />}
              {t(badgeConfig[item.badge].label)}
            </div>
          )}
        </div>
        {desc && <p className={`text-xs leading-relaxed mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{desc}</p>}
        <div className="flex items-center justify-between gap-3">
          <span className={`font-bold ${isDark ? 'text-brand-yellow' : 'text-brand-red'}`}>{item.price}</span>
          <button
            onClick={handleAdd}
            className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-semibold transition-all duration-200 ${
              added
                ? 'bg-green-500 text-white scale-95'
                : isDark
                  ? 'bg-brand-red/20 text-brand-red hover:bg-brand-red hover:text-white'
                  : 'bg-brand-red/10 text-brand-red hover:bg-brand-red hover:text-white'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {added ? '✓ Added!' : t('menu.order')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Menu() {
  const { t, lang } = useLanguage();
  const { isDark } = useTheme();
  const { ref, visible } = useInView();
  const [activeTab, setActiveTab] = useState('dine');

  const filtered = menuData.filter(item => item.category === activeTab);

  return (
    <section id="menu" ref={ref} className={`section-padding ${isDark ? 'bg-brand-black-soft' : 'bg-gray-50'}`}>
      <div className="container-max">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="section-subtitle">{t('menu.subtitle')}</p>
          <h2 className={`section-title mb-4 ${isDark ? 'text-white' : 'text-brand-black'}`}>{t('menu.title')}</h2>
          <p className={`text-base max-w-xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('menu.desc')}</p>
        </div>

        {/* Tabs */}
        <div className={`flex gap-2 overflow-x-auto scrollbar-hide mb-8 pb-1 transition-all duration-700 delay-100 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-brand-red text-white shadow-red-glow'
                  : isDark
                    ? 'bg-white/10 text-gray-300 hover:bg-white/15 hover:text-white'
                    : 'bg-white text-gray-600 hover:bg-brand-red/10 hover:text-brand-red border border-black/5'
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className={`transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <MenuCard item={item} isDark={isDark} t={t} lang={lang} />
            </div>
          ))}
        </div>

        {/* Note */}
        <div className={`mt-8 p-4 rounded-2xl border text-sm ${isDark ? 'bg-brand-black-card border-white/5 text-gray-400' : 'bg-white border-black/5 text-gray-500 shadow-card'}`}>
          <p>* {lang === 'id' ? 'Harga dalam Rupiah (Rp). Tambahan Sambal Bawang atau Geprek dikenakan biaya Rp4.000 per porsi.' : 'Prices in Indonesian Rupiah (Rp). Extra Garlic Chili or Geprek is charged at Rp4,000 per serving.'}</p>
        </div>
      </div>
    </section>
  );
}

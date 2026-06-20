import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'id' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Nav
    'nav.about': 'Tentang Kami',
    'nav.menu': 'Menu',
    'nav.owners': 'Pemilik',
    'nav.history': 'Sejarah',
    'nav.locations': 'Lokasi Gerai',
    'nav.contact': 'Kontak',
    'nav.order': 'Pesan Sekarang',

    // Hero
    'hero.brand': 'OLIVE FRIED CHICKEN',
    'hero.tagline': 'Ayam Goreng Terenak di Yogyakarta',
    'hero.subtitle': 'Sejak 2011 — Rasa Krispi Autentik yang Selalu Bikin Ketagihan',
    'hero.cta.primary': 'Cek Lokasi Gerai',
    'hero.cta.secondary': 'Lihat Menu',
    'hero.badge': 'Sejak 2011',
    'hero.rating': '4.4 Rating Google Maps',
    'hero.outlets': '25 Gerai',
    'hero.cities': '5 Kota',

    // About
    'about.subtitle': 'Tentang Kami',
    'about.title': 'Tentang Olive Fried Chicken',
    'about.desc': 'Olive Fried Chicken hadir untuk mewujudkan mimpi: ayam goreng rasa enak, tekstur super krispi, dan harga yang terjangkau untuk semua kalangan — terutama mahasiswa. Lahir dari pengalaman nyata, tumbuh menjadi ikon kuliner.',
    'about.vision': 'Visi Kami',
    'about.vision.text': 'Menghadirkan ayam goreng enak, higienis, dan terjangkau untuk mahasiswa dan semua kalangan masyarakat.',
    'about.since': 'Tahun Berdiri',
    'about.outlets': 'Jumlah Gerai',
    'about.rating': 'Rating Google',
    'about.cities': 'Kota Layanan',
    'about.slogan': '"Olive for Live"',

    // Menu
    'menu.subtitle': 'Daftar Menu',
    'menu.title': 'Menu Olive Fried Chicken',
    'menu.desc': 'Pilihan lengkap dari paket hemat hingga side item lezat. Harga terjangkau, cita rasa premium.',
    'menu.tab.dine': 'Makan di Tempat',
    'menu.tab.chicken': 'Chicken Only',
    'menu.tab.side': 'Side Item',
    'menu.tab.drinks': 'Minuman',
    'menu.tab.takeaway': 'Bungkus',
    'menu.tab.extra': 'Tambahan',
    'menu.paket.teh': 'Paket Teh',
    'menu.paket.taro': 'Paket Taro',
    'menu.order': 'Pesan',
    'menu.popular': 'Populer',
    'menu.new': 'Baru',
    'menu.best': 'Best Seller',

    // Owners
    'owners.subtitle': 'Tim Pendiri',
    'owners.title': 'Pemilik Olive Fried Chicken',
    'owners.kunardi.role': 'Direktur Utama & Pendiri',
    'owners.kunardi.bio': 'Visioner di balik Olive Fried Chicken. Pernah merasakan hidup dari Rp1.000/hari, kemudian mewujudkan impian menghadirkan ayam goreng berkualitas dengan harga terjangkau untuk semua kalangan.',
    'owners.aurora.role': 'Manajemen Operasional',
    'owners.aurora.bio': 'Lulusan Manajemen Universitas Sanata Dharma Yogyakarta. Sosok sentral di balik kesuksesan brand, mengelola operasional dan menjaga kualitas produk tetap konsisten sejak 2011.',
    'owners.quote.kunardi': '"Saya ingin semua orang bisa menikmati ayam goreng yang enak tanpa harus khawatir soal harga."',
    'owners.quote.aurora': '"Konsistensi kualitas adalah kunci. Kami menjaga standar di setiap gerai dengan penuh dedikasi."',

    // History
    'history.subtitle': 'Perjalanan Kami',
    'history.title': 'Sejarah & Latar Belakang',
    'history.2011.title': 'Lahirnya Olive (2011)',
    'history.2011.desc': 'Olive Fried Chicken lahir di Jalan Taman Siswa No.712, Yogyakarta. Bermula dari impian sederhana: hadirkan ayam goreng enak dan terjangkau untuk mahasiswa.',
    'history.2013.title': 'Berkembang Organik (2013)',
    'history.2013.desc': 'Tanpa franchise, Olive berkembang satu per satu untuk menjaga kualitas. Brand mulai dikenal luas di kalangan mahasiswa Yogyakarta.',
    'history.2017.title': 'Ekspansi Regional (2017)',
    'history.2017.desc': 'Olive melebarkan sayap ke Solo dan Semarang. Semboyan "Olive for Live" semakin akrab di telinga generasi muda.',
    'history.2020.title': 'Bertahan & Tumbuh (2020)',
    'history.2020.desc': 'Di tengah pandemi, Olive tetap beroperasi dan membantu mahasiswa mendapat makanan berkualitas dengan harga terjangkau.',
    'history.2025.title': '25 Gerai & Ikon Kuliner (2025)',
    'history.2025.desc': 'Kini hadir di 25 gerai di Yogyakarta, Solo, Semarang, dan Kebumen. Menjadi ikon kuliner dan oleh-oleh khas Yogyakarta.',

    // Locations
    'locations.subtitle': 'Temukan Kami',
    'locations.title': 'Lokasi Gerai',
    'locations.desc': 'Temukan gerai Olive Fried Chicken terdekat di kota Anda.',
    'locations.filter.all': 'Semua',
    'locations.filter.yogyakarta': 'Yogyakarta',
    'locations.filter.semarang': 'Semarang',
    'locations.filter.solo': 'Solo',
    'locations.filter.kebumen': 'Kebumen',
    'locations.hours': 'Senin - Minggu: 09:00 - 21:30',
    'locations.maps': 'Lihat di Google Maps',
    'locations.phone': 'Telepon',

    // Testimonials
    'testimonials.subtitle': 'Ulasan Pelanggan',
    'testimonials.title': 'Apa Kata Mereka Tentang Olive',
    'testimonials.rating.text': 'Rata-rata Rating',
    'testimonials.reviews.count': '1.000+ Ulasan',
    'testimonials.source': 'Google Maps',

    // Contact
    'contact.subtitle': 'Hubungi Kami',
    'contact.title': 'Kontak Kami',
    'contact.findUs': 'Temukan Kami',
    'contact.findUs.value': 'Klik untuk melihat semua lokasi gerai Olive',
    'contact.address': 'Alamat',
    'contact.hours': 'Jam Operasional',
    'contact.hours.value': 'Senin - Minggu: 09:00 - 21:30',
    'contact.social': 'Media Sosial',
    'contact.form.name': 'Nama Lengkap',
    'contact.form.email': 'Alamat Email',
    'contact.form.phone': 'Nomor Telepon',
    'contact.form.message': 'Pesan',
    'contact.form.submit': 'Kirim Pesan',
    'contact.form.placeholder.name': 'Masukkan nama Anda',
    'contact.form.placeholder.email': 'Masukkan email Anda',
    'contact.form.placeholder.phone': 'Masukkan nomor telepon',
    'contact.form.placeholder.message': 'Tulis pesan Anda di sini...',
    'contact.form.success': 'Pesan berhasil dikirim! Kami akan segera menghubungi Anda.',

    // Footer
    'footer.tagline': 'Ayam Goreng Terenak di Yogyakarta Sejak 2011',
    'footer.links': 'Tautan Cepat',
    'footer.info': 'Informasi',
    'footer.outlets.count': '25 Gerai',
    'footer.service.area': 'Area Layanan',
    'footer.service.cities': 'Yogyakarta, Solo, Semarang, Kebumen',
    'footer.rating': '4.4⭐ Google Maps',
    'footer.follow': 'Ikuti Kami',
    'footer.copyright': '© 2026 Olive Fried Chicken. All Rights Reserved.',
    'footer.made': 'Made with ❤️ by Hyve Studio',

    // Promo Banner
    'promo.title': 'Promo Spesial Bulan Ini!',
    'promo.desc': 'Paket Hemat Teh Dua hanya Rp10.000. Yuk order sekarang!',
    'promo.countdown': 'Berakhir dalam:',
    'promo.days': 'Hari',
    'promo.hours': 'Jam',
    'promo.minutes': 'Menit',
    'promo.seconds': 'Detik',
    'promo.cta': 'Klaim Promo',

    // Loyalty
    'loyalty.subtitle': 'Program Loyalitas',
    'loyalty.title': 'Olive Rewards',
    'loyalty.desc': 'Kumpulkan poin setiap pembelian dan tukarkan dengan menu gratis. Semakin sering makan, semakin banyak reward!',
    'loyalty.step1.title': 'Daftar',
    'loyalty.step1.desc': 'Daftar sebagai member Olive Rewards',
    'loyalty.step2.title': 'Kumpulkan Poin',
    'loyalty.step2.desc': 'Dapatkan poin setiap pembelian',
    'loyalty.step3.title': 'Tukar Reward',
    'loyalty.step3.desc': 'Tukar poin dengan menu gratis',
    'loyalty.cta': 'Bergabung Sekarang',
  },
  en: {
    // Nav
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.owners': 'Founders',
    'nav.history': 'History',
    'nav.locations': 'Locations',
    'nav.contact': 'Contact',
    'nav.order': 'Order Now',

    // Hero
    'hero.brand': 'OLIVE FRIED CHICKEN',
    'hero.tagline': 'The Best Fried Chicken in Yogyakarta',
    'hero.subtitle': 'Since 2011 — Authentic Crispy Flavor That Always Keeps You Coming Back',
    'hero.cta.primary': 'Find a Location',
    'hero.cta.secondary': 'View Menu',
    'hero.badge': 'Since 2011',
    'hero.rating': '4.4 Google Maps Rating',
    'hero.outlets': '25 Outlets',
    'hero.cities': '5 Cities',

    // About
    'about.subtitle': 'About Us',
    'about.title': 'About Olive Fried Chicken',
    'about.desc': 'Olive Fried Chicken was born to fulfill a dream: great-tasting fried chicken with a super crispy texture at an affordable price for everyone — especially students. Born from real experience, grown into a culinary icon.',
    'about.vision': 'Our Vision',
    'about.vision.text': 'To deliver delicious, hygienic, and affordable fried chicken for students and people from all walks of life.',
    'about.since': 'Founded',
    'about.outlets': 'Outlets',
    'about.rating': 'Google Rating',
    'about.cities': 'Cities Served',
    'about.slogan': '"Olive for Live"',

    // Menu
    'menu.subtitle': 'Our Menu',
    'menu.title': 'Olive Fried Chicken Menu',
    'menu.desc': 'A complete selection from budget meal deals to delicious side items. Affordable price, premium taste.',
    'menu.tab.dine': 'Dine In',
    'menu.tab.chicken': 'Chicken Only',
    'menu.tab.side': 'Side Items',
    'menu.tab.drinks': 'Beverages',
    'menu.tab.takeaway': 'Takeaway',
    'menu.tab.extra': 'Extras',
    'menu.paket.teh': 'Tea Package',
    'menu.paket.taro': 'Taro Package',
    'menu.order': 'Order',
    'menu.popular': 'Popular',
    'menu.new': 'New',
    'menu.best': 'Best Seller',

    // Owners
    'owners.subtitle': 'Our Founders',
    'owners.title': 'Olive Fried Chicken Founders',
    'owners.kunardi.role': 'Managing Director & Founder',
    'owners.kunardi.bio': 'The visionary behind Olive Fried Chicken. Once lived on just Rp1,000/day, then realized his dream of bringing quality fried chicken at affordable prices to everyone.',
    'owners.aurora.role': 'Operations Management',
    'owners.aurora.bio': 'Graduate of Management from Sanata Dharma University, Yogyakarta. The central figure behind the brand\'s success, managing operations and maintaining consistent product quality since 2011.',
    'owners.quote.kunardi': '"I want everyone to enjoy great fried chicken without worrying about the price."',
    'owners.quote.aurora': '"Consistency in quality is key. We uphold our standards at every outlet with full dedication."',

    // History
    'history.subtitle': 'Our Journey',
    'history.title': 'History & Background',
    'history.2011.title': 'Olive is Born (2011)',
    'history.2011.desc': 'Olive Fried Chicken was founded on Jalan Taman Siswa No.712, Yogyakarta. Starting from a simple dream: offer delicious and affordable fried chicken for students.',
    'history.2013.title': 'Organic Growth (2013)',
    'history.2013.desc': 'Without franchising, Olive expanded one outlet at a time to preserve quality. The brand gained wide recognition among Yogyakarta students.',
    'history.2017.title': 'Regional Expansion (2017)',
    'history.2017.desc': 'Olive spread its wings to Solo and Semarang. The slogan "Olive for Live" became increasingly familiar among the younger generation.',
    'history.2020.title': 'Resilience & Growth (2020)',
    'history.2020.desc': 'Amid the pandemic, Olive continued operating, helping students access quality food at affordable prices.',
    'history.2025.title': '25 Outlets & Culinary Icon (2025)',
    'history.2025.desc': 'Now with 25 outlets across Yogyakarta, Solo, Semarang, and Kebumen. A culinary icon and souvenir of Yogyakarta.',

    // Locations
    'locations.subtitle': 'Find Us',
    'locations.title': 'Store Locations',
    'locations.desc': 'Find the nearest Olive Fried Chicken outlet in your city.',
    'locations.filter.all': 'All',
    'locations.filter.yogyakarta': 'Yogyakarta',
    'locations.filter.semarang': 'Semarang',
    'locations.filter.solo': 'Solo',
    'locations.filter.kebumen': 'Kebumen',
    'locations.hours': 'Mon - Sun: 09:00 - 21:30',
    'locations.maps': 'View on Google Maps',
    'locations.phone': 'Phone',

    // Testimonials
    'testimonials.subtitle': 'Customer Reviews',
    'testimonials.title': 'What They Say About Olive',
    'testimonials.rating.text': 'Average Rating',
    'testimonials.reviews.count': '1,000+ Reviews',
    'testimonials.source': 'Google Maps',

    // Contact
    'contact.subtitle': 'Get In Touch',
    'contact.title': 'Contact Us',
    'contact.findUs': 'Find Us',
    'contact.findUs.value': 'Click to view all Olive outlet locations',
    'contact.address': 'Address',
    'contact.hours': 'Operating Hours',
    'contact.hours.value': 'Monday - Sunday: 09:00 - 21:30',
    'contact.social': 'Social Media',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.placeholder.name': 'Enter your name',
    'contact.form.placeholder.email': 'Enter your email',
    'contact.form.placeholder.phone': 'Enter your phone number',
    'contact.form.placeholder.message': 'Write your message here...',
    'contact.form.success': 'Message sent successfully! We will contact you shortly.',

    // Footer
    'footer.tagline': 'The Best Fried Chicken in Yogyakarta Since 2011',
    'footer.links': 'Quick Links',
    'footer.info': 'Information',
    'footer.outlets.count': '±115 Outlets',
    'footer.service.area': 'Service Area',
    'footer.service.cities': 'Yogyakarta, Solo, Semarang, Kebumen',
    'footer.rating': '4.4⭐ Google Maps',
    'footer.follow': 'Follow Us',
    'footer.copyright': '© 2026 Olive Fried Chicken. All Rights Reserved.',
    'footer.made': 'Made with ❤️ by Hyve Studio',

    // Promo Banner
    'promo.title': 'Special Promo This Month!',
    'promo.desc': 'Tea Package Two for only Rp10,000. Order now!',
    'promo.countdown': 'Ends in:',
    'promo.days': 'Days',
    'promo.hours': 'Hours',
    'promo.minutes': 'Minutes',
    'promo.seconds': 'Seconds',
    'promo.cta': 'Claim Promo',

    // Loyalty
    'loyalty.subtitle': 'Loyalty Program',
    'loyalty.title': 'Olive Rewards',
    'loyalty.desc': 'Collect points with every purchase and redeem them for free menu items. The more you eat, the more rewards you get!',
    'loyalty.step1.title': 'Register',
    'loyalty.step1.desc': 'Sign up as an Olive Rewards member',
    'loyalty.step2.title': 'Earn Points',
    'loyalty.step2.desc': 'Get points with every purchase',
    'loyalty.step3.title': 'Redeem Rewards',
    'loyalty.step3.desc': 'Exchange points for free menu items',
    'loyalty.cta': 'Join Now',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('id');

  const t = (key: string): string => {
    return translations[lang][key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

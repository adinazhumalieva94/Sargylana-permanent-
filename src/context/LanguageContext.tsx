import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'ru' | 'en';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Navbar
    'nav.about': 'Обо мне',
    'nav.services': 'Услуги',
    'nav.gallery': 'Галерея',
    'nav.reviews': 'Отзывы',
    'nav.faq': 'Вопросы',
    'nav.contacts': 'Контакты',
    'nav.book': 'Записаться',
    'nav.call': 'Позвонить',

    // Hero
    'hero.badge': 'Премиум качество • Чикаго',
    'hero.title1': 'Перманентный макияж',
    'hero.title2': 'бровей и губ',
    'hero.title3': 'в Чикаго',
    'hero.description': 'Подчеркните вашу естественную красоту с помощью премиального перманентного макияжа в Чикаго. Сертифицированный русскоязычный мастер. Индивидуальный подбор формы, премиум пигменты и 100% стерильность для идеального результата на 2 года.',
    'hero.bookOnline': 'Записаться онлайн',
    'hero.writeWhatsApp': 'Написать в WhatsApp',
    'hero.callMaster': 'Позвонить мастеру',
    'hero.badge1.title': 'Сертификация США',
    'hero.badge1.desc': 'Дипломированный мастер',
    'hero.badge2.title': '100% Стерильность',
    'hero.badge2.desc': 'Одноразовые расходники',
    'hero.badge3.title': 'Естественный вид',
    'hero.badge3.desc': 'Никаких синих бровей',

    // About Me
    'about.badge': 'О мастере и философии',
    'about.title1': 'Ваша красота заслуживает',
    'about.title2': 'безупречного мастерства',
    'about.p1': 'Здравствуйте! Меня зовут Саргылана Атамкулова, я профессиональный русскоязычный дипломированный мастер перманентного макияжа в Чикаго. Моя главная цель — подчеркнуть ваши природные достоинства, сделать лицо свежим и выразительным, сохраняя при этом абсолютную естественность.',
    'about.p2': 'Я не создаю шаблонные брови или «пластилиновые» губы. Каждая работа — это искусство подбора идеальной формы, симметрии и пигмента на основе архитектуры вашего лица и цветотипа. Я работаю по самым передовым, безболезненным бескровным техникам на высококлассном оборудовании, гарантируя долговечный и предсказуемый результат.',
    'about.badgeText': 'Сертифицированный ТОП-мастер перманента в Чикаго.',
    'about.bilingual': 'Bilingual Service: Консультации и процедуры проводятся на русском и английском языках.',
    'about.ach1': 'Сертифицированный мастер международного класса',
    'about.ach2': 'Более 5 лет успешной практики и более 1500 довольных клиентов',
    'about.ach3': 'Использование премиальных американских и европейских гипоаллергенных пигментов',
    'about.ach4': 'Медицинская стерильность и одноразовые картриджи, вскрываемые при вас',
    'about.ach5': 'Свободно говорю на русском и английском языках (Bilingual Master in Chicago)',

    // Services
    'services.badge': 'Профессиональные услуги',
    'services.title1': 'Премиальные техники',
    'services.title2': 'перманента',
    'services.desc': 'Подчеркните контуры, добавьте выразительности и забудьте о ежедневном макияже на 1.5–3 года.',
    'services.popular': 'Популярно',
    'services.book': 'Выбрать и записаться',
    'services.duration': 'длительность',
    'services.hours': 'часа',
    'services.hour': 'час',

    // Before After
    'gallery.badge': 'Портфолио работ',
    'gallery.title1': 'Результаты',
    'gallery.title2': 'До и После',
    'gallery.desc': 'Перетаскивайте золотой слайдер, чтобы оценить преображение и невероятную естественность наших работ.',
    'gallery.browsBtn': 'Брови (Brows)',
    'gallery.lipsBtn': 'Губы (Lips)',
    'gallery.before': 'До (Before)',
    'gallery.after': 'После (After)',
    'gallery.beforeTitle': 'До процедуры:',
    'gallery.afterTitle': 'После процедуры:',
    'gallery.browsBefore': 'Редкие волоски, отсутствие выраженной формы, необходимость ежедневного подкрашивания карандашом.',
    'gallery.browsAfter': 'Натуральный пудровый эффект, симметричные контуры, цвет идеально подходит к тону кожи и волос.',
    'gallery.lipsBefore': 'Асимметрия, нечеткий бледный контур, синеватый или серый подтон губ.',
    'gallery.lipsAfter': 'Сочный, свежий и невероятно нежный оттенок губ, четкий изящный контур, визуальный объем.',

    // Reviews
    'reviews.badge': 'Отзывы счастливых клиентов',
    'reviews.title1': 'Что говорят о',
    'reviews.title2': 'нашем мастерстве',
    'reviews.desc': 'Доверие наших клиентов — наша главная награда. Ознакомьтесь с реальными отзывами девушек из Чикаго.',
    'reviews.rating': 'Оценка 5.0 / 5.0 на основе 120+ отзывов в Google Maps и Yelp в Чикаго.',

    // FAQ
    'faq.badge': 'Ответы на популярные вопросы',
    'faq.title1': 'Часто задаваемые',
    'faq.title2': 'вопросы',
    'faq.desc': 'Всё, что вам нужно знать перед тем, как записаться на пудровые брови или акварельные губы.',
    'faq.bannerTitle': 'Остались вопросы или сомнения?',
    'faq.bannerDesc': 'Запишитесь на бесплатную индивидуальную консультацию по телефону или напишите в мессенджер. Мы подберем форму и ответим на все вопросы!',
    'faq.waBtn': 'Консультация в WhatsApp',
    'faq.callBtn': 'Позвонить',

    // Booking Form
    'book.badge': 'Онлайн календарь записи',
    'book.title1': 'Забронируйте',
    'book.title2': 'удобное время',
    'book.desc': 'Выберите желаемую услугу, дату и заполните контакты. Мы перезвоним в течение 30 минут для подтверждения.',
    'book.step1': 'Шаг 1: Выберите дату',
    'book.step2': 'Шаг 2: Выберите время',
    'book.step3': 'Шаг 3: Ваши контактные данные',
    'book.selectedTime': 'ВЫБРАННОЕ ВРЕМЯ',
    'book.labelService': 'Выберите услугу',
    'book.labelName': 'Ваше Имя *',
    'book.placeholderName': 'Введите ваше имя',
    'book.labelPhone': 'Номер Телефона *',
    'book.placeholderPhone': '+1 (___) ___-____',
    'book.labelEmail': 'Электронная почта (Email)',
    'book.placeholderEmail': 'yourname@gmail.com',
    'book.labelComments': 'Комментарий или особые пожелания',
    'book.placeholderComments': 'Напишите ваши вопросы или предпочтения (например, у меня уже есть старый татуаж бровей)',
    'book.submitBtn': 'Подтвердить бронирование',
    'book.successTitle': 'Спасибо!',
    'book.successDesc': 'Мы свяжемся с вами в ближайшее время для подтверждения записи.',
    'book.detailsTitle': 'ДЕТАЛИ ЗАПИСИ:',
    'book.detailsName': 'Имя:',
    'book.detailsService': 'Услуга:',
    'book.detailsDate': 'Дата:',
    'book.detailsTime': 'Время:',
    'book.bookAgain': 'Записать еще раз',
    'book.savedTitle': 'Ваши бронирования в этом браузере',

    // Maps
    'map.badge': 'Адрес и местоположение',
    'map.title1': 'Ждем вас в нашей',
    'map.title2': 'студии в Lincolnshire',
    'map.desc': 'Уютный кабинет премиум-класса по адресу 970 Milwaukee Ave с бесплатным удобным паркингом и профессиональным сервисом.',
    'map.contacts': 'Контакты',
    'map.addressLabel': 'Наш Адрес',
    'map.addressVal': '970 Milwaukee Ave Suite B, Lincolnshire, IL 60069',
    'map.addressSub': 'Lincolnshire, Chicagoland',
    'map.phoneLabel': 'Телефон',
    'map.emailLabel': 'Email',
    'map.hoursLabel': 'Режим работы',
    'map.hoursWeek': 'Пн – Сб: 09:00 – 20:00',
    'map.hoursSun': 'Вс: По предварительной записи',
    'map.parkingDesc': 'Для клиентов доступен комфортабельный бесплатный паркинг непосредственно перед входом в студию.',

    // Footer
    'footer.desc': 'Премиум перманентный макияж бровей и губ в Линкольншире, Иллинойс (Chicagoland). Подчеркиваем вашу естественную красоту с гарантией стерильности и высокого качества пигментов.',
    'footer.servicesTitle': 'Услуги',
    'footer.salonTitle': 'Студия в Lincolnshire',
    'footer.seoTitle': 'Популярные запросы Google (SEO Chicago):',
    'footer.rights': 'Все права защищены.',
    'footer.builtWith': 'Создано с',
    'footer.builtWith2': 'для вашей естественной красоты',
    'footer.whatsapp': 'Написать в WhatsApp'
  },
  en: {
    // Navbar
    'nav.about': 'About Me',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.reviews': 'Reviews',
    'nav.faq': 'FAQ',
    'nav.contacts': 'Contacts',
    'nav.book': 'Book Now',
    'nav.call': 'Call',

    // Hero
    'hero.badge': 'Premium Quality • Chicago',
    'hero.title1': 'Permanent Makeup',
    'hero.title2': 'Eyebrows & Lips',
    'hero.title3': 'in Chicago',
    'hero.description': 'Enhance your natural beauty with premium permanent makeup in Chicago. Certified bilingual master. Custom shape matching, premium pigments, and 100% sterility for perfect results that last up to 2 years.',
    'hero.bookOnline': 'Book Online',
    'hero.writeWhatsApp': 'Message on WhatsApp',
    'hero.callMaster': 'Call Master',
    'hero.badge1.title': 'US Certified',
    'hero.badge1.desc': 'Certified professional',
    'hero.badge2.title': '100% Sterile',
    'hero.badge2.desc': 'Single-use disposables',
    'hero.badge3.title': 'Natural Look',
    'hero.badge3.desc': 'No blue brows guarantee',

    // About Me
    'about.badge': 'About Master & Philosophy',
    'about.title1': 'Your Beauty Deserves',
    'about.title2': 'Flawless Craftsmanship',
    'about.p1': 'Hello! My name is Sargylana Atamkulova, I am a professional certified permanent makeup artist in Chicago. My main goal is to emphasize your natural features, make your face look fresh and expressive, while maintaining absolute naturalness.',
    'about.p2': 'I do not create generic eyebrows or "plastic" lips. Every work is an art of selecting the perfect shape, symmetry, and pigment based on your facial architecture and color type. I use advanced, painless, bloodless techniques on premium equipment, guaranteeing a long-lasting and predictable result.',
    'about.badgeText': 'Certified TOP Permanent Makeup Master in Chicago.',
    'about.bilingual': 'Bilingual Service: Consultations and procedures are available in English and Russian.',
    'about.ach1': 'International-class certified master artist',
    'about.ach2': 'Over 5 years of successful practice and 1500+ happy clients',
    'about.ach3': 'We use only premium hypoallergenic US & European pigments',
    'about.ach4': 'Medical sterility with single-use cartridges opened right before you',
    'about.ach5': 'Fluent in English and Russian (Bilingual Master in Chicago)',

    // Services
    'services.badge': 'Professional Services',
    'services.title1': 'Premium Permanent',
    'services.title2': 'Techniques',
    'services.desc': 'Define contours, add expressiveness, and forget about daily makeup for 1.5–3 years.',
    'services.popular': 'Popular',
    'services.book': 'Select and Book',
    'services.duration': 'duration',
    'services.hours': 'hours',
    'services.hour': 'hour',

    // Before After
    'gallery.badge': 'Portfolio of Works',
    'gallery.title1': 'Before & After',
    'gallery.title2': 'Results',
    'gallery.desc': 'Drag the golden slider to appreciate the transformation and extreme naturalness of our works.',
    'gallery.browsBtn': 'Eyebrows (Brows)',
    'gallery.lipsBtn': 'Lips (Lip Blush)',
    'gallery.before': 'Before',
    'gallery.after': 'After',
    'gallery.beforeTitle': 'Before procedure:',
    'gallery.afterTitle': 'After procedure:',
    'gallery.browsBefore': 'Sparse eyebrow hairs, lack of defined shape, daily need for pencil shading.',
    'gallery.browsAfter': 'Natural ombre powder effect, symmetrical contours, color tailored to skin and hair tone.',
    'gallery.lipsBefore': 'Asymmetry, faded and blurry contours, pale bluish or grayish lip tint.',
    'gallery.lipsAfter': 'Juicy, fresh, and extremely gentle lip color, defined elegant contour, visual volume.',

    // Reviews
    'reviews.badge': 'Happy Clients Reviews',
    'reviews.title1': 'What they say about',
    'reviews.title2': 'Our Craftsmanship',
    'reviews.desc': 'Our clients trust is our highest reward. Read authentic reviews from ladies in Chicago.',
    'reviews.rating': 'Rated 5.0 / 5.0 based on 120+ reviews on Google Maps and Yelp in Chicago.',

    // FAQ
    'faq.badge': 'Answers to Popular Questions',
    'faq.title1': 'Frequently Asked',
    'faq.title2': 'Questions',
    'faq.desc': 'Everything you need to know before booking your powder brows or lip blush procedure.',
    'faq.bannerTitle': 'Still Have Questions or Doubts?',
    'faq.bannerDesc': 'Book a free phone consultation or drop a message on WhatsApp. We will help you choose the best style and answer all questions!',
    'faq.waBtn': 'Consultation via WhatsApp',
    'faq.callBtn': 'Call Us',

    // Booking Form
    'book.badge': 'Online Booking Calendar',
    'book.title1': 'Book Your',
    'book.title2': 'Convenient Time',
    'book.desc': 'Select your preferred service, date, and enter contacts. We will call you within 30 minutes to confirm.',
    'book.step1': 'Step 1: Choose Date',
    'book.step2': 'Step 2: Choose Time Slot',
    'book.step3': 'Step 3: Enter Your Details',
    'book.selectedTime': 'SELECTED TIME',
    'book.labelService': 'Select Service',
    'book.labelName': 'Your Name *',
    'book.placeholderName': 'Enter your name',
    'book.labelPhone': 'Phone Number *',
    'book.placeholderPhone': '+1 (___) ___-____',
    'book.labelEmail': 'Email Address',
    'book.placeholderEmail': 'yourname@gmail.com',
    'book.labelComments': 'Comments or Special Requests',
    'book.placeholderComments': 'Type your questions or requests (e.g. I have old faded microblading/tattoo)',
    'book.submitBtn': 'Confirm Booking',
    'book.successTitle': 'Thank You!',
    'book.successDesc': 'We will contact you shortly to confirm your booking.',
    'book.detailsTitle': 'BOOKING DETAILS:',
    'book.detailsName': 'Name:',
    'book.detailsService': 'Service:',
    'book.detailsDate': 'Date:',
    'book.detailsTime': 'Time:',
    'book.bookAgain': 'Book Another Slot',
    'book.savedTitle': 'Your bookings in this browser',

    // Maps
    'map.badge': 'Address & Location',
    'map.title1': 'Welcome to Our',
    'map.title2': 'Lincolnshire Studio',
    'map.desc': 'Cozy premium private beauty studio at 970 Milwaukee Ave with free convenient parking and exceptional personal service.',
    'map.contacts': 'Contact Info',
    'map.addressLabel': 'Our Address',
    'map.addressVal': '970 Milwaukee Ave Suite B, Lincolnshire, IL 60069',
    'map.addressSub': 'Lincolnshire, Chicagoland',
    'map.phoneLabel': 'Phone',
    'map.emailLabel': 'Email',
    'map.hoursLabel': 'Working Hours',
    'map.hoursWeek': 'Mon – Sat: 09:00 AM – 08:00 PM',
    'map.hoursSun': 'Sun: By appointment only',
    'map.parkingDesc': 'Free spacious surface parking is available right in front of our studio entrance.',

    // Footer
    'footer.desc': 'Premium permanent makeup for eyebrows and lips in Lincolnshire, IL. Emphasizing your natural beauty with sterile disposable tools and premium pigments. Custom aesthetic approach.',
    'footer.servicesTitle': 'Services',
    'footer.salonTitle': 'Lincolnshire Studio',
    'footer.seoTitle': 'Popular Google Search Queries (SEO Chicago):',
    'footer.rights': 'All rights reserved.',
    'footer.builtWith': 'Crafted with',
    'footer.builtWith2': 'for your natural beauty',
    'footer.whatsapp': 'Chat on WhatsApp'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Try loading initial language from localStorage or default to 'ru'
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('aura_pmu_lang');
    return (saved === 'en' || saved === 'ru') ? (saved as Language) : 'ru';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aura_pmu_lang', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['ru'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

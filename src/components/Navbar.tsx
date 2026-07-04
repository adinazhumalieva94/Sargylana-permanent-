import { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, Sparkles, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import sargylanaLogo from '../assets/images/sargylana_logo_1782875161873.jpg';

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ru' ? 'en' : 'ru');
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F5ECE3]/90 backdrop-blur-md shadow-sm border-b border-stone-200/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2.5 cursor-pointer group animate-fade-in"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border border-gold-400/60 bg-stone-950 flex items-center justify-center shrink-0 shadow-md group-hover:border-gold-500 transition-colors">
              <img 
                src={sargylanaLogo} 
                alt="Sargylana Atamkulova PMU Logo" 
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-base sm:text-lg md:text-xl font-bold tracking-widest text-stone-950 group-hover:text-gold-600 transition-colors uppercase">
                Sargylana Atamkulova
              </span>
              <span className="text-[9px] sm:text-[10px] font-sans font-semibold tracking-[0.22em] text-gold-600 uppercase mt-0.5 leading-none">
                PMU
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-stone-600 hover:text-gold-600 font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {t('nav.about')}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-stone-600 hover:text-gold-600 font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {t('nav.services')}
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-stone-600 hover:text-gold-600 font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {t('nav.gallery')}
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-stone-600 hover:text-gold-600 font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {t('nav.reviews')}
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-stone-600 hover:text-gold-600 font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {t('nav.faq')}
            </button>
            <button
              onClick={() => scrollToSection('map')}
              className="text-stone-600 hover:text-gold-600 font-medium text-sm tracking-wide transition-colors cursor-pointer"
            >
              {t('nav.contacts')}
            </button>
          </div>

          {/* Language selection & CTA Button */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            {/* Full Language Switcher */}
            <div className="flex items-center bg-stone-200/60 p-0.5 rounded-full border border-stone-300/30">
              <button
                onClick={() => setLanguage('ru')}
                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  language === 'ru'
                    ? 'bg-stone-900 text-white shadow-md scale-102'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-300/30'
                }`}
                title="Русский язык"
              >
                RU
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  language === 'en'
                    ? 'bg-stone-900 text-white shadow-md scale-102'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-300/30'
                }`}
                title="English language"
              >
                EN
              </button>
            </div>

            <a
              href="tel:+17739976364"
              className="flex items-center space-x-2 text-stone-900 hover:text-gold-600 font-semibold transition-all duration-350 hover:scale-105 bg-stone-100/80 hover:bg-gold-50/50 px-3.5 py-2 rounded-full border border-stone-300/60 hover:border-gold-300 shadow-sm whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-gold-500 fill-gold-500/10 shrink-0" />
              <span className="font-sans text-xs xl:text-sm tracking-wide">+1 (773) 997-6364</span>
            </a>
            <button
              onClick={onBookClick}
              className="inline-flex items-center justify-center bg-stone-900 hover:bg-gold-600 text-white font-medium text-sm px-4 xl:px-5 py-2.5 rounded-full shadow-md hover:shadow-lg hover:shadow-gold-500/10 transition-all duration-300 cursor-pointer"
            >
              <Calendar className="h-4 w-4 mr-2" />
              {t('nav.book')}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-2">
            {/* Full Language Switcher for mobile */}
            <div className="flex items-center bg-stone-200/60 p-0.5 rounded-full border border-stone-300/30">
              <button
                onClick={() => setLanguage('ru')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  language === 'ru'
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  language === 'en'
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="tel:+17739976364"
              className="h-8 w-8 rounded-full border border-stone-300/80 bg-stone-100/50 flex items-center justify-center text-stone-700 hover:text-gold-600 hover:border-gold-400 transition-colors shadow-sm"
              aria-label="Call master"
            >
              <Phone className="h-4 w-4 text-gold-500 fill-gold-500/5 shrink-0" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-gold-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#F5ECE3] border-b border-stone-200 shadow-xl py-4 px-4 absolute top-full left-0 right-0 z-40 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection('about')}
              className="text-left py-2 px-3 hover:bg-gold-50 text-stone-700 hover:text-gold-700 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              {t('nav.about')}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-left py-2 px-3 hover:bg-gold-50 text-stone-700 hover:text-gold-700 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              {t('nav.services')}
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-left py-2 px-3 hover:bg-gold-50 text-stone-700 hover:text-gold-700 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              {t('nav.gallery')} {language === 'ru' ? '(До/После)' : '(Before/After)'}
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-left py-2 px-3 hover:bg-gold-50 text-stone-700 hover:text-gold-700 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              {t('nav.reviews')}
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-left py-2 px-3 hover:bg-gold-50 text-stone-700 hover:text-gold-700 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              {t('nav.faq')}
            </button>
            <button
              onClick={() => scrollToSection('map')}
              className="text-left py-2 px-3 hover:bg-gold-50 text-stone-700 hover:text-gold-700 rounded-md font-medium text-sm transition-colors cursor-pointer"
            >
              {t('nav.contacts')}
            </button>

            <div className="pt-4 border-t border-stone-200/60 flex flex-col space-y-3">
              <a
                href="tel:+17739976364"
                className="flex items-center justify-center space-x-2 text-stone-900 py-2.5 border border-stone-300 rounded-full font-semibold text-sm transition-colors hover:bg-gold-50/20 hover:border-gold-300"
              >
                <Phone className="h-4 w-4 text-gold-500 fill-gold-500/10 shrink-0" />
                <span className="font-sans">+1 (773) 997-6364</span>
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookClick();
                }}
                className="flex items-center justify-center bg-stone-900 text-white py-3 rounded-full font-medium text-sm transition-all shadow-md hover:bg-gold-600"
              >
                <Calendar className="h-4 w-4 mr-2" />
                {t('nav.book')}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}


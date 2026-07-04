import { motion } from 'motion/react';
import { Calendar, Phone, MessageCircle, Sparkles, Award, ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import makeupHeroBg from '../assets/images/makeup_hero_bg_1782846321840.jpg';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#F5ECE3]">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={makeupHeroBg}
          alt="Luxury beauty clinic permanent makeup Chicago"
          className="w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5ECE3]/95 via-[#F5ECE3]/85 to-transparent md:bg-gradient-to-r md:from-[#F5ECE3]/95 md:via-[#F5ECE3]/80 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5ECE3] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-24">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Subtle Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-gold-100/60 border border-gold-300/40 px-3.5 py-1.5 rounded-full mb-6"
          >
            <Sparkles className="h-4 w-4 text-gold-600 animate-pulse" />
            <span className="text-xs sm:text-sm font-medium tracking-wide text-gold-800 uppercase">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-stone-900 leading-[1.15] mb-6 tracking-tight"
          >
            {t('hero.title1')} <br />
            <span className="font-serif font-normal italic text-gold-600 block sm:inline">{t('hero.title2')}</span> {t('hero.title3')}
          </motion.h1>

          {/* Value Proposition & SEO Keywords */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-stone-600 font-light leading-relaxed mb-10 max-w-2xl"
          >
            {t('hero.description')}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-16"
          >
            <button
              onClick={onBookClick}
              className="bg-stone-950 hover:bg-gold-600 text-white font-medium text-base px-8 py-4 rounded-full shadow-lg hover:shadow-gold-500/10 active:scale-98 transition-all duration-300 text-center cursor-pointer"
            >
              {t('hero.bookOnline')}
            </button>
            
            <a
              href="https://wa.me/17739976364?text=Здравствуйте!%20Хочу%20записаться%20на%20перманентный%20макияж"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-emerald-50 hover:bg-emerald-100 border border-emerald-300/50 text-emerald-800 font-medium text-base px-6 py-4 rounded-full active:scale-98 transition-all duration-300"
            >
              <MessageCircle className="h-5 w-5 mr-2 text-emerald-600" />
              {t('hero.writeWhatsApp')}
            </a>

            <a
              href="tel:+17739976364"
              className="inline-flex items-center justify-center bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 text-base font-medium px-6 py-4 rounded-full active:scale-98 transition-all duration-300"
            >
              <Phone className="h-4 w-4 mr-2 text-gold-600" />
              {t('hero.callMaster')}
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-stone-300/40"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-gold-100/75 rounded-xl text-gold-700">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900">{t('hero.badge1.title')}</h3>
                <p className="text-xs text-stone-500">{t('hero.badge1.desc')}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-gold-100/75 rounded-xl text-gold-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900">{t('hero.badge2.title')}</h3>
                <p className="text-xs text-stone-500">{t('hero.badge2.desc')}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-gold-100/75 rounded-xl text-gold-700">
                <Heart className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-stone-900">{t('hero.badge3.title')}</h3>
                <p className="text-xs text-stone-500">{t('hero.badge3.desc')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Aesthetic Bottom Wave / Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F5ECE3] to-transparent pointer-events-none" />
    </section>
  );
}


import { motion } from 'motion/react';
import { Award, CheckCircle, Sparkles, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import sargylanaPortrait from '../assets/images/sargylana_portrait_1782875179965_1782878686017.jpg';

export default function AboutMe() {
  const { language, t } = useLanguage();

  const achievementsKeys = [
    'about.ach1',
    'about.ach2',
    'about.ach3',
    'about.ach4',
    'about.ach5'
  ];

  return (
    <section id="about" className="py-24 bg-[#F5ECE3] relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-gold-200/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait Image Side */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src={sargylanaPortrait}
                alt={language === 'ru' ? 'Sargylana Atamkulova PMU - мастер перманентного макияжа в Чикаго' : 'Sargylana Atamkulova PMU - Permanent Makeup Artist in Chicago'}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Decorative Gold Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 sm:right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-gold-200/60 max-w-[200px]"
            >
              <div className="flex items-center space-x-2 text-gold-600 mb-1">
                <Award className="h-5 w-5" />
                <span className="font-serif italic font-medium">{language === 'ru' ? 'Sargylana Atamkulova PMU' : 'Sargylana Atamkulova PMU'}</span>
              </div>
              <p className="text-xs text-stone-600 font-light">
                {t('about.badgeText')}
              </p>
            </motion.div>
          </div>

          {/* Biography Content Side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 text-gold-600 mb-3">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold tracking-wider uppercase">{t('about.badge')}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-6">
                {t('about.title1')} <br />
                <span className="font-serif italic text-gold-600 font-normal">{t('about.title2')}</span>
              </h2>

              <p className="text-stone-600 font-light leading-relaxed mb-6 text-base sm:text-lg">
                {t('about.p1')}
              </p>

              <p className="text-stone-600 font-light leading-relaxed mb-8">
                {t('about.p2')}
              </p>

              {/* Achievements list */}
              <div className="space-y-3.5 mb-10">
                {achievementsKeys.map((key, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-stone-700 font-light">{t(key)}</span>
                  </div>
                ))}
              </div>

              {/* Languages Banner */}
              <div className="inline-flex items-center space-x-3 bg-stone-100/80 px-4 py-3 rounded-xl border border-stone-200/50">
                <Languages className="h-5 w-5 text-stone-600" />
                <p className="text-xs sm:text-sm text-stone-600 font-medium">
                  {t('about.bilingual')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}


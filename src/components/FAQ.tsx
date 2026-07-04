import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { faqData, FAQItem } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const { language, t } = useLanguage();

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#F5ECE3] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-gold-600 mb-3">
            <HelpCircle className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-wider uppercase">{t('faq.badge')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-4">
            {t('faq.title1')} <span className="font-serif italic text-gold-600 font-normal">{t('faq.title2')}</span>
          </h2>
          <p className="text-stone-500 font-light max-w-xl mx-auto text-base sm:text-lg">
            {t('faq.desc')}
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className="space-y-4">
          {faqData.map((item: FAQItem) => {
            const isOpen = openId === item.id;
            const question = language === 'ru' ? item.questionRu : item.questionEn;
            const answer = language === 'ru' ? item.answerRu : item.answerEn;

            return (
              <div
                key={item.id}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold-300 shadow-sm"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-serif text-base sm:text-lg font-medium text-stone-900 focus:outline-none cursor-pointer"
                >
                  <span className="pr-4">{question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-gold-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Answer Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-stone-100 text-stone-600 font-light text-sm sm:text-base leading-relaxed bg-[#F5ECE3]/40">
                        {answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Banner */}
        <div className="mt-16 text-center bg-white border border-gold-200/50 rounded-2xl p-6 sm:p-8 shadow-md">
          <Sparkles className="h-8 w-8 text-gold-500 mx-auto mb-3" />
          <h3 className="font-serif text-lg sm:text-xl text-stone-900 mb-2">{t('faq.bannerTitle')}</h3>
          <p className="text-xs sm:text-sm text-stone-500 font-light max-w-lg mx-auto mb-6">
            {t('faq.bannerDesc')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/17739976364?text=Здравствуйте!%20Хочу%20получить%20бесплатную%20консультацию"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-[#25D366] hover:bg-[#128C7E] text-white font-medium text-sm px-6 py-3 rounded-full shadow transition-all duration-300"
            >
              {t('faq.waBtn')}
            </a>
            <a
              href="tel:+17739976364"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-stone-950 hover:bg-gold-600 text-white font-medium text-sm px-6 py-3 rounded-full shadow transition-all duration-300"
            >
              {t('faq.callBtn')}: +1 (773) 997-6364
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}


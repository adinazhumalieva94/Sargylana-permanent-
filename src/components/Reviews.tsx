import { motion } from 'motion/react';
import { Star, MessageSquare, Sparkles, Quote } from 'lucide-react';
import { reviewsData, Review } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function Reviews() {
  const { language, t } = useLanguage();

  return (
    <section id="reviews" className="py-24 bg-[#FAF6F0] relative overflow-hidden">
      {/* Decorative floral/golden glow blur */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-gold-600 mb-3">
            <MessageSquare className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-wider uppercase">{t('reviews.badge')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-4">
            {t('reviews.title1')} <span className="font-serif italic text-gold-600 font-normal">{t('reviews.title2')}</span>
          </h2>
          <p className="text-stone-500 font-light max-w-xl mx-auto text-base sm:text-lg">
            {t('reviews.desc')}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviewsData.map((review: Review, index: number) => {
            const text = language === 'ru' ? review.textRu : review.textEn;
            const service = language === 'ru' ? review.serviceRu : review.serviceEn;

            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#F5ECE3] border border-stone-200/60 rounded-2xl p-6 sm:p-8 relative hover:shadow-xl hover:border-gold-200 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Quote Mark background */}
                <Quote className="absolute right-6 top-6 h-12 w-12 text-gold-200/35 pointer-events-none" />

                <div>
                  {/* Stars and Service info */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 text-gold-500 fill-gold-500" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono tracking-wider text-gold-700 bg-gold-100/60 px-2.5 py-1 rounded-full uppercase">
                      {service}
                    </span>
                  </div>

                  {/* Testimony */}
                  <p className="text-stone-700 font-light text-sm sm:text-base leading-relaxed mb-6 italic">
                    "{text}"
                  </p>
                </div>

                {/* Author & Date info */}
                <div className="flex items-center justify-between pt-4 border-t border-stone-200/50 mt-auto">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded-full bg-gold-200 flex items-center justify-center font-serif text-gold-800 font-bold text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <span className="text-sm font-semibold text-stone-900">{review.name}</span>
                  </div>
                  <span className="text-xs text-stone-400">{review.date}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Google & Yelp Badges */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-stone-500 font-light flex items-center justify-center gap-2 flex-wrap">
            <Sparkles className="h-4 w-4 text-gold-500" />
            {t('reviews.rating')}
          </p>
        </div>

      </div>
    </section>
  );
}


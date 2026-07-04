import { motion } from 'motion/react';
import { Sparkles, Clock, DollarSign, Check, ChevronRight } from 'lucide-react';
import { servicesData, Service } from '../data';
import { useLanguage } from '../context/LanguageContext';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const { language, t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-gold-600 mb-3">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-wider uppercase">{t('services.badge')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-4">
            {t('services.title1')} <span className="font-serif italic text-gold-600 font-normal">{t('services.title2')}</span>
          </h2>
          <p className="text-stone-500 font-light max-w-xl mx-auto text-base sm:text-lg">
            {t('services.desc')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {servicesData.map((service: Service, index: number) => {
            const isHighlight = service.id === 'brows' || service.id === 'lips';
            const title = language === 'ru' ? service.titleRu : service.titleEn;
            const description = language === 'ru' ? service.descriptionRu : service.descriptionEn;
            const duration = language === 'ru' ? service.durationRu : service.durationEn;
            const features = language === 'ru' ? service.featuresRu : service.featuresEn;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`flex flex-col rounded-2xl p-6 sm:p-8 transition-all duration-300 relative overflow-hidden ${
                  isHighlight 
                    ? 'bg-[#F5ECE3] border border-gold-200/50 shadow-md hover:shadow-xl hover:border-gold-300' 
                    : 'bg-white border border-stone-200 shadow-sm hover:shadow-lg hover:border-stone-300'
                }`}
              >
                {/* Visual Accent for Highlight Services */}
                {isHighlight && (
                  <div className="absolute top-0 right-0 bg-gold-400 text-stone-950 text-[10px] font-bold tracking-widest uppercase px-3.5 py-1 rounded-bl-xl">
                    {t('services.popular')}
                  </div>
                )}

                {/* Service Details */}
                <div className="mb-6">
                  <span className="text-xs text-stone-400 font-mono tracking-wider block mb-1">
                    {service.id.toUpperCase()} SERVICE
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-900 font-semibold mb-3">
                    {title}
                  </h3>
                  <p className="text-xs italic text-gold-600 font-medium mb-4">
                    {service.titleEn}
                  </p>
                  <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed h-auto md:h-24 lg:h-28 xl:h-24">
                    {description}
                  </p>
                </div>

                {/* Meta details (Price & Time) */}
                <div className="flex items-center gap-6 py-4 my-4 border-y border-stone-200/60 text-sm">
                  <div className="flex items-center text-stone-800">
                    <DollarSign className="h-4.5 w-4.5 text-gold-500 mr-1" />
                    <span className="font-serif text-lg font-bold">{service.price}</span>
                  </div>
                  <div className="flex items-center text-stone-500">
                    <Clock className="h-4.5 w-4.5 text-gold-500 mr-1.5" />
                    <span className="font-light">{duration}</span>
                  </div>
                </div>

                {/* Key Points */}
                <ul className="space-y-2.5 mb-8 flex-grow">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start text-xs sm:text-sm text-stone-600">
                      <Check className="h-4.5 w-4.5 text-gold-500 shrink-0 mr-2 mt-0.5" />
                      <span className="font-light leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Booking button */}
                <button
                  onClick={() => onSelectService(service.id)}
                  className={`w-full py-3.5 px-4 rounded-xl font-medium text-sm flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isHighlight
                      ? 'bg-stone-900 text-white hover:bg-gold-600 shadow-md hover:shadow-lg'
                      : 'bg-stone-100 text-stone-800 hover:bg-stone-200'
                  }`}
                >
                  {t('services.book')}
                  <ChevronRight className="h-4 w-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


import { MapPin, Phone, Mail, Clock, Compass } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function GoogleMap() {
  const { t } = useLanguage();

  return (
    <section id="map" className="py-24 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-gold-600 mb-3">
            <MapPin className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-wider uppercase">{t('map.badge')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-4">
            {t('map.title1')} <span className="font-serif italic text-gold-600 font-normal">{t('map.title2')}</span>
          </h2>
          <p className="text-stone-500 font-light max-w-xl mx-auto text-base sm:text-lg">
            {t('map.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#F5ECE3] border border-stone-200/60 rounded-3xl overflow-hidden shadow-xl">
          
          {/* Location details card */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-8">
              <h3 className="font-serif text-2xl text-stone-900 font-medium pb-4 border-b border-stone-200/60">
                {t('map.contacts')}
              </h3>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gold-100 rounded-xl text-gold-700 mt-1 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-1">{t('map.addressLabel')}</h4>
                  <p className="text-sm sm:text-base text-stone-800 font-light whitespace-pre-line">
                    970 Milwaukee Ave, Suite B
                    Lincolnshire, IL 60069
                  </p>
                  <p className="text-xs text-gold-600 mt-1 font-medium italic">{t('map.addressSub')}</p>
                </div>
              </div>

              {/* Phones & Emails */}
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gold-100 rounded-xl text-gold-700 mt-1 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-1">{t('map.phoneLabel')}</h4>
                  <a href="tel:+17739976364" className="text-sm sm:text-base text-stone-800 font-medium hover:text-gold-600 block transition-colors">
                    +1 (773) 997-6364
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gold-100 rounded-xl text-gold-700 mt-1 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-1">{t('map.emailLabel')}</h4>
                  <a href="mailto:sargylana.pmu.chicago@gmail.com" className="text-sm sm:text-base text-stone-800 font-light hover:text-gold-600 block transition-colors">
                    sargylana.pmu.chicago@gmail.com
                  </a>
                </div>
              </div>

              {/* Clock / Open Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gold-100 rounded-xl text-gold-700 mt-1 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-1">{t('map.hoursLabel')}</h4>
                  <p className="text-sm text-stone-800 font-light">
                    {t('map.hoursWeek')}
                  </p>
                  <p className="text-sm text-stone-800 font-light">
                    {t('map.hoursSun')}
                  </p>
                </div>
              </div>
            </div>

            {/* Parking & Transportation alert */}
            <div className="pt-6 border-t border-stone-200 mt-8 flex items-start space-x-3 text-xs text-stone-500 font-light leading-relaxed">
              <Compass className="h-5 w-5 text-gold-500 shrink-0" />
              <p>
                {t('map.parkingDesc')}
              </p>
            </div>
          </div>

          {/* Iframe Maps Side */}
          <div className="lg:col-span-8 h-[380px] sm:h-[480px] w-full relative">
            <iframe
              title="Sargylana Atamkulova PMU Lincolnshire"
              src="https://maps.google.com/maps?q=970%20Milwaukee%20Ave%20Suite%20B,%20Lincolnshire,%20IL%2060069&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[105%] hover:grayscale-0 transition-all duration-700"
            />
          </div>

        </div>
      </div>
    </section>
  );
}


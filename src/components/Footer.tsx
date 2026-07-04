import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin, Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import sargylanaLogo from '../assets/images/sargylana_logo_1782875161873.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { language, t } = useLanguage();

  return (
    <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative h-10 w-10 rounded-full overflow-hidden border border-gold-400/60 bg-stone-950 flex items-center justify-center shrink-0 shadow-md">
                <img 
                  src={sargylanaLogo} 
                  alt="Sargylana Atamkulova PMU Logo" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-white uppercase">
                  Sargylana Atamkulova
                </span>
                <span className="text-[9px] sm:text-[10px] font-sans font-semibold tracking-[0.22em] text-gold-400 uppercase mt-0.5 leading-none">
                  PMU
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-sm">
              {t('footer.desc')}
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-4">
              <a 
                href="https://instagram.com/sargylana_atamkulova" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-9 w-9 bg-stone-900 rounded-full flex items-center justify-center text-stone-300 hover:text-gold-400 hover:bg-stone-800 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-9 w-9 bg-stone-900 rounded-full flex items-center justify-center text-stone-300 hover:text-gold-400 hover:bg-stone-800 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://tiktok.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-9 w-9 bg-stone-900 rounded-full flex items-center justify-center text-stone-300 hover:text-gold-400 hover:bg-stone-800 transition-colors"
                aria-label="TikTok"
              >
                <span className="text-xs font-bold tracking-tighter">TT</span>
              </a>
              <a 
                href="https://wa.me/17739976364" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-9 w-9 bg-stone-900 rounded-full flex items-center justify-center text-stone-300 hover:text-gold-400 hover:bg-stone-800 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-white uppercase">{t('footer.servicesTitle')}</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-400 font-light">
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  {language === 'ru' ? 'Пудровые брови' : 'Ombre Powder Brows'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  {language === 'ru' ? 'Акварельные губы' : 'Aquarelle Lip Blush'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  {language === 'ru' ? 'Перманентный татуаж губ' : 'Permanent Lip Tattoo'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  {language === 'ru' ? 'Коррекция перманента' : 'PMU Touch-up / Correction'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-white uppercase">{t('footer.salonTitle')}</h4>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-400 font-light">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                <span>970 Milwaukee Ave Suite B, Lincolnshire, IL 60069</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                <a href="tel:+17739976364" className="hover:text-gold-400 transition-colors">+1 (773) 997-6364</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                <a href="mailto:sargylana.pmu.chicago@gmail.com" className="hover:text-gold-400 transition-colors">sargylana.pmu.chicago@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* SEO Keywords Tag Cloud */}
        <div className="pt-8 border-t border-stone-800 text-[11px] text-stone-600 space-y-2">
          <p className="font-semibold text-stone-500">{t('footer.seoTitle')}</p>
          <div className="flex flex-wrap gap-2 leading-relaxed">
            <span className="hover:text-gold-400 transition-colors cursor-default">Permanent make up Chicago</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-default">Eyebrows Chicago</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-default">Lip Blush Chicago</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-default">Перманент Чикаго</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-default">Русскоязычный мастер перманентного макияжа в чикаго</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-default">Татуаж губ в Чикаго</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-default">Aquarelle Lip Blush Chicago</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-stone-800 text-center flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {currentYear} Sargylana Atamkulova PMU Chicago. {t('footer.rights')}</p>
          <p className="flex items-center justify-center gap-1.5">
            {t('footer.builtWith')} <Heart className="h-3 w-3 text-gold-500 fill-gold-500" /> {t('footer.builtWith2')}
          </p>
        </div>

      </div>
    </footer>
  );
}


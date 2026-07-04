import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function WhatsAppSticky() {
  const { language, t } = useLanguage();
  
  const textMsg = language === 'ru' 
    ? 'Здравствуйте! Хочу записаться на перманентный макияж' 
    : 'Hello! I would like to book a permanent makeup session';

  return (
    <a
      href={`https://wa.me/17739976364?text=${encodeURIComponent(textMsg)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] active:scale-95 transition-all duration-300 hover:shadow-[#25D366]/30 hover:shadow-lg flex items-center justify-center group"
      aria-label="Contact us on WhatsApp"
    >
      {/* Pulse visual effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping -z-10 group-hover:animate-none" />
      <MessageCircle className="h-6 w-6" />
      
      {/* Decorative hover tooltip */}
      <span className="absolute right-16 bg-stone-900 text-white text-xs font-semibold px-3.5 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md border border-stone-800">
        {t('footer.whatsapp')}
      </span>
    </a>
  );
}


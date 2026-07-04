import { useState, useEffect } from 'react';
import { Monitor, Smartphone, ExternalLink, X, Globe, Sparkles, Check, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PreviewHelperProps {
  isSimulatedMobile: boolean;
  setIsSimulatedMobile: (val: boolean) => void;
}

export default function PreviewHelper({ isSimulatedMobile, setIsSimulatedMobile }: PreviewHelperProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [showQr, setShowQr] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  if (!isVisible) return null;

  const handleOpenNewTab = () => {
    window.open(currentUrl, '_blank');
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-2xl bg-stone-900/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-2xl border border-stone-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs tracking-wide animate-in fade-in slide-in-from-top-4 duration-300 font-sans">
      
      {/* Brand & Language Indicator */}
      <div className="flex items-center space-x-3 shrink-0">
        <div className="bg-gold-500/15 text-gold-400 p-1.5 rounded-lg border border-gold-500/20 flex items-center justify-center">
          <Sparkles className="h-4 w-4 animate-pulse" />
        </div>
        <div>
          <p className="font-serif font-semibold text-stone-100 flex items-center gap-1">
            {language === 'ru' ? 'Панель предпросмотра' : 'Preview Control Panel'}
          </p>
          <p className="text-[10px] text-stone-400 font-mono">
            {language === 'ru' ? 'Тестируйте мобильную и ПК версии' : 'Test responsive layouts'}
          </p>
        </div>
      </div>

      {/* Control Buttons Group */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        
        {/* View Mode Selectors */}
        <div className="flex items-center bg-stone-800/80 p-0.5 rounded-xl border border-stone-700/50">
          <button
            onClick={() => setIsSimulatedMobile(false)}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
              !isSimulatedMobile
                ? 'bg-white text-stone-950 font-semibold shadow-sm'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span className="text-[10px] uppercase font-mono">{language === 'ru' ? 'ПК' : 'PC'}</span>
          </button>
          <button
            onClick={() => setIsSimulatedMobile(true)}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
              isSimulatedMobile
                ? 'bg-white text-stone-950 font-semibold shadow-sm'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span className="text-[10px] uppercase font-mono">{language === 'ru' ? 'Тел' : 'Phone'}</span>
          </button>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center bg-stone-800/80 p-0.5 rounded-xl border border-stone-700/50">
          <button
            onClick={() => setLanguage('ru')}
            className={`px-2.5 py-1.5 text-[10px] font-mono rounded-lg transition-all cursor-pointer ${
              language === 'ru' ? 'bg-gold-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
            }`}
          >
            RU
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1.5 text-[10px] font-mono rounded-lg transition-all cursor-pointer ${
              language === 'en' ? 'bg-gold-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
            }`}
          >
            EN
          </button>
        </div>

        {/* Open Fullscreen Button */}
        <button
          onClick={handleOpenNewTab}
          className="bg-stone-800 hover:bg-stone-750 text-stone-200 border border-stone-700/60 px-3 py-2 rounded-xl flex items-center space-x-1.5 transition-all cursor-pointer"
          title={language === 'ru' ? 'Открыть на весь экран' : 'Open full screen'}
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span className="text-[10px] font-mono uppercase">{language === 'ru' ? 'Вкладка' : 'New Tab'}</span>
        </button>

        {/* QR Code trigger */}
        <div className="relative">
          <button
            onClick={() => setShowQr(!showQr)}
            className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
              showQr 
                ? 'bg-gold-500 text-stone-950 border-gold-400 shadow-md' 
                : 'bg-stone-800 text-stone-200 border-stone-700/60 hover:bg-stone-750'
            }`}
            title={language === 'ru' ? 'Показать QR код для телефона' : 'Show QR code for mobile'}
          >
            <QrCode className="h-3.5 w-3.5" />
          </button>

          {showQr && (
            <div className="absolute right-0 top-12 bg-white text-stone-900 p-4 rounded-2xl shadow-2xl border border-stone-200 w-48 text-center animate-in zoom-in-95 duration-200 z-[110]">
              <p className="text-[10px] font-semibold text-stone-800 mb-2 uppercase tracking-wide font-sans">
                {language === 'ru' ? 'Сканируйте телефоном' : 'Scan with your phone'}
              </p>
              <div className="bg-stone-50 p-2 rounded-xl border border-stone-100 flex items-center justify-center mb-2">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(currentUrl)}`}
                  alt="QR Code"
                  className="w-32 h-32 object-contain"
                />
              </div>
              <p className="text-[8px] text-stone-500 font-mono break-all leading-tight">
                {currentUrl}
              </p>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-6 w-px bg-stone-800" />

        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="p-1.5 hover:bg-stone-800 rounded-lg text-stone-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close preview control panel"
        >
          <X className="h-4 w-4" />
        </button>

      </div>
    </div>
  );
}

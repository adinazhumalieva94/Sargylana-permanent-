import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeftRight, Camera, Eye, X, ChevronLeft, ChevronRight, Instagram, Sparkles, Calendar, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Dynamic image imports to support Vite packaging in production
import eyebrowsBeforeExactImg from '../assets/images/eyebrows_before_exact_1782880158384.jpg';
import eyebrowsDoneImg from '../assets/images/eyebrows_done_1782846343794_1782878763624.jpg';
import lipsBeforeExactImg from '../assets/images/lips_before_exact_1782880172040.jpg';
import lipsDoneImg from '../assets/images/lips_done_1782846354163_1782878772003.jpg';

import eyebrowsCloseupImg from '../assets/images/eyebrows_closeup_1782876530344_1782878731351.jpg';
import lipsCloseupImg from '../assets/images/lips_closeup_1782876539611_1782878739163.jpg';
import sargylanaWorkingImg from '../assets/images/sargylana_working_1782876512117_1782878711165.jpg';
import studioInteriorImg from '../assets/images/studio_interior_1782876521405_1782878791020.jpg';
import happyClientImg from '../assets/images/happy_client_1782876549703_1782878799828.jpg';
import sargylanaPortraitImg from '../assets/images/sargylana_portrait_1782875179965_1782878686017.jpg';

interface SliderData {
  id: string;
  titleRu: string;
  titleEn: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  keywordsRu: string;
  keywordsEn: string;
}

const sliderItems: SliderData[] = [
  {
    id: 'brows-slider',
    titleRu: 'Пудровые Брови (Ombre Powder Brows)',
    titleEn: 'Ombre Powder Brows',
    category: 'brows',
    beforeImage: eyebrowsBeforeExactImg,
    afterImage: eyebrowsDoneImg,
    keywordsRu: 'Брови Чикаго • Перманент Чикаго',
    keywordsEn: 'Eyebrows Chicago • PMU Chicago'
  },
  {
    id: 'lips-slider',
    titleRu: 'Акварельные Губы (Aquarelle Lip Blush)',
    titleEn: 'Aquarelle Lip Blush',
    category: 'lips',
    beforeImage: lipsBeforeExactImg,
    afterImage: lipsDoneImg,
    keywordsRu: 'Lip Blush Чикаго • Татуаж губ Чикаго',
    keywordsEn: 'Lip Blush Chicago • Lip Tattoo Chicago'
  }
];

interface PortfolioItem {
  id: string;
  image: string;
  category: 'results' | 'process' | 'studio' | 'clients';
  titleRu: string;
  titleEn: string;
  descRu: string;
  descEn: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    image: eyebrowsCloseupImg,
    category: 'results',
    titleRu: 'Пудровые брови (Теневое напыление)',
    titleEn: 'Ombre Powder Brows (Shadow Shading)',
    descRu: 'Естественный бархатный эффект сразу после процедуры',
    descEn: 'Natural velvet shadow look immediately after procedure'
  },
  {
    id: 'p2',
    image: lipsCloseupImg,
    category: 'results',
    titleRu: 'Акварельные губы (Бесконтурная техника)',
    titleEn: 'Aquarelle Lip Blush (Non-outline technique)',
    descRu: 'Мягкое нюдовое насыщение и возвращение свежего контура',
    descEn: 'Soft nude saturation and restoration of clear natural contours'
  },
  {
    id: 'p3',
    image: sargylanaWorkingImg,
    category: 'process',
    titleRu: 'Процесс работы Саргыланы',
    titleEn: 'Sargylana in Work Process',
    descRu: '100% стерильность, высококлассное оборудование из США',
    descEn: '100% sterile disposable tools, premium equipment from USA'
  },
  {
    id: 'p4',
    image: studioInteriorImg,
    category: 'studio',
    titleRu: 'Современный интерьер нашей студии',
    titleEn: 'Modern Luxury Studio Interior',
    descRu: 'Премиальный уют, идеальная чистота и комфорт для клиентов',
    descEn: 'Premium cozy clinical setup, absolute sanitization and client comfort'
  },
  {
    id: 'p5',
    image: happyClientImg,
    category: 'clients',
    titleRu: 'Довольные клиенты после процедуры',
    titleEn: 'Happy Clients Post-Procedure',
    descRu: 'Сияющая улыбка и уверенность в своей безупречности каждый день',
    descEn: 'Glow of confidence and hassle-free perfect look every single morning'
  },
  {
    id: 'p6',
    image: eyebrowsDoneImg,
    category: 'results',
    titleRu: 'Готовый заживший результат бровей',
    titleEn: 'Fully Healed Eyebrows Result',
    descRu: 'Мягкий градиент без резких линий и ухода в синеву',
    descEn: 'Gentle gradient, no hard boundaries, guaranteed natural color transition'
  },
  {
    id: 'p7',
    image: lipsDoneImg,
    category: 'results',
    titleRu: 'Идеальный нюдовый оттенок губ',
    titleEn: 'Perfect Nude Lip Blush Healed',
    descRu: 'Акварельное заполнение без эффекта «пластилиновых» губ',
    descEn: 'Seamless lip color infusing, replacing lipstick entirely'
  },
  {
    id: 'p8',
    image: sargylanaPortraitImg,
    category: 'process',
    titleRu: 'Портрет мастера Саргыланы Атамкуловой',
    titleEn: 'Portrait of Master Sargylana Atamkulova',
    descRu: 'Лицензированный топ-мастер перманентного макияжа в Иллинойсе',
    descEn: 'Licensed top permanent makeup master in Illinois, Chicagoland area'
  }
];

interface BeforeAfterProps {
  onBookClick?: () => void;
}

export default function BeforeAfter({ onBookClick }: BeforeAfterProps) {
  const [activeCategory, setActiveCategory] = useState<'brows' | 'lips'>('brows');
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const [containerWidth, setContainerWidth] = useState(480);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const { language, t } = useLanguage();

  // Portfolio Grid State
  const [selectedPortfolioCat, setSelectedPortfolioCat] = useState<string>('all');
  const [lightboxActive, setLightboxActive] = useState<{
    items: { image: string; title: string; desc: string; category?: string }[];
    index: number;
  } | null>(null);

  const activeItem = sliderItems.find(item => item.category === activeCategory) || sliderItems[0];

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.getBoundingClientRect().width);
      }
    };

    // Initial measurement and dynamic resize observers
    updateWidth();
    window.addEventListener('resize', updateWidth);
    
    // Check again shortly to handle image loaded or transition widths
    const timer = setTimeout(updateWidth, 150);

    return () => {
      window.removeEventListener('resize', updateWidth);
      clearTimeout(timer);
    };
  }, [activeCategory]);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        handleMove(e.clientX);
      }
    };
    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (isDragging.current && e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('mousemove', handleGlobalMouseMove);
    window.addEventListener('touchend', handleGlobalMouseUp);
    window.addEventListener('touchmove', handleGlobalTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('touchend', handleGlobalMouseUp);
      window.removeEventListener('touchmove', handleGlobalTouchMove);
    };
  }, []);

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true;
    if ('clientX' in e) {
      handleMove(e.clientX);
    } else if ('touches' in e && e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  // Filter portfolio items
  const filteredPortfolio = portfolioItems.filter(item => 
    selectedPortfolioCat === 'all' || item.category === selectedPortfolioCat
  );

  // Lightbox handlers
  const openLightbox = (items: { image: string; title: string; desc: string; category?: string }[], index: number) => {
    setLightboxActive({ items, index });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxActive(null);
    document.body.style.overflow = '';
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    setLightboxActive(prev => {
      if (!prev) return null;
      const { items, index } = prev;
      let newIndex = direction === 'next' ? index + 1 : index - 1;
      if (newIndex >= items.length) newIndex = 0;
      if (newIndex < 0) newIndex = items.length - 1;
      return { items, index: newIndex };
    });
  };

  const openSliderLightbox = () => {
    const items = [
      {
        image: activeItem.beforeImage,
        title: language === 'ru' 
          ? `${activeItem.titleRu} — До процедуры` 
          : `${activeItem.titleEn} — Before Procedure`,
        desc: language === 'ru' 
          ? 'Фото до процедуры. Естественные брови/губы без перманентного макияжа.' 
          : 'Natural state before the permanent makeup procedure.',
        category: activeItem.category
      },
      {
        image: activeItem.afterImage,
        title: language === 'ru' 
          ? `${activeItem.titleRu} — После процедуры` 
          : `${activeItem.titleEn} — After Procedure`,
        desc: language === 'ru' 
          ? 'Результат после процедуры перманентного макияжа. Идеальная форма, плотность и насыщенность.' 
          : 'The stunning healed result after the permanent makeup procedure with perfect shape and color.',
        category: activeItem.category
      }
    ];
    openLightbox(items, 1); // Start with After (index 1) so they can slide to Before
  };

  const handleLightboxBook = () => {
    closeLightbox();
    setTimeout(() => {
      if (onBookClick) {
        onBookClick();
      } else {
        const element = document.getElementById('booking');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 100);
  };

  // Keyboard and swipe handlers
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleLightboxTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleLightboxTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isSwipe = Math.abs(distance) > 50;
    if (isSwipe) {
      if (distance > 0) {
        navigateLightbox('next');
      } else {
        navigateLightbox('prev');
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxActive) return;
      if (e.key === 'ArrowRight') {
        navigateLightbox('next');
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox('prev');
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxActive]);

  // Portfolio Categories Translate Helper
  const getCatLabel = (cat: string) => {
    if (language === 'ru') {
      switch (cat) {
        case 'all': return 'Все фото';
        case 'results': return 'Результаты';
        case 'process': return 'Процесс';
        case 'studio': return 'Студия';
        case 'clients': return 'Клиенты';
        default: return cat;
      }
    } else {
      switch (cat) {
        case 'all': return 'All Photos';
        case 'results': return 'PMU Results';
        case 'process': return 'Work Process';
        case 'studio': return 'Studio Interior';
        case 'clients': return 'Our Guests';
        default: return cat;
      }
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#F5ECE3] relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/4 -right-64 w-96 h-96 rounded-full bg-gold-200/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 rounded-full bg-gold-200/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-gold-600 mb-3 animate-fade-in">
            <Camera className="h-4.5 w-4.5" />
            <span className="text-xs font-semibold tracking-wider uppercase">{t('gallery.badge')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-4">
            {t('gallery.title1')} <span className="font-serif italic text-gold-600 font-normal">{t('gallery.title2')}</span>
          </h2>
          <p className="text-stone-500 font-light max-w-xl mx-auto text-base sm:text-lg">
            {t('gallery.desc')}
          </p>
        </div>

        {/* 1. INTERACTIVE BEFORE-AFTER SLIDER */}
        <div className="mb-24">
          {/* Category Toggles for Slider */}
          <div className="flex justify-center space-x-3 sm:space-x-4 mb-8">
            <button
              onClick={() => {
                setActiveCategory('brows');
                setSliderPosition(50);
              }}
              className={`px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === 'brows'
                  ? 'bg-stone-950 text-white shadow-md border border-stone-950 scale-102'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:border-stone-300'
              }`}
            >
              {t('gallery.browsBtn')}
            </button>
            <button
              onClick={() => {
                setActiveCategory('lips');
                setSliderPosition(50);
              }}
              className={`px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === 'lips'
                  ? 'bg-stone-950 text-white shadow-md border border-stone-950 scale-102'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:border-stone-300'
              }`}
            >
              {t('gallery.lipsBtn')}
            </button>
          </div>

          {/* Slider Frame */}
          <div className="max-w-xl mx-auto bg-white p-3.5 sm:p-4 rounded-[2rem] shadow-xl border border-stone-200/60 mb-10 transition-all duration-300">
            <div 
              ref={containerRef}
              onMouseDown={startDrag}
              onTouchStart={startDrag}
              className="relative h-[320px] sm:h-[420px] rounded-[1.5rem] overflow-hidden cursor-ew-resize select-none border border-stone-100"
            >
              {/* After Image (Full Color) */}
              <img
                src={activeItem.afterImage}
                alt={language === 'ru' ? activeItem.titleRu : activeItem.titleEn}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Before Image Overlay (Real Before Photo) */}
              <div 
                className="absolute inset-y-0 left-0 right-0 overflow-hidden pointer-events-none border-r border-gold-300/40"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeItem.beforeImage}
                  alt="Before"
                  className="absolute inset-y-0 left-0 w-full h-full object-cover pointer-events-none"
                  style={{ width: containerWidth }}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-stone-950/85 backdrop-blur-md px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-white tracking-widest uppercase pointer-events-none border border-white/10 shadow-sm">
                {t('gallery.before')}
              </div>
              <div className="absolute top-4 right-4 bg-gold-600/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-white tracking-widest uppercase pointer-events-none border border-gold-400/20 shadow-sm">
                {t('gallery.after')}
              </div>

              {/* Slider Divider Bar and Handle */}
              <div 
                className="absolute inset-y-0 w-1 bg-gold-400 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-11 sm:h-11 bg-white border-2 border-gold-400 rounded-full flex items-center justify-center shadow-xl cursor-ew-resize transition-transform duration-200 active:scale-110">
                  <ArrowLeftRight className="h-4 w-4 text-gold-600" />
                </div>
              </div>

              {/* Fullscreen Zoom Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openSliderLightbox();
                }}
                className="absolute bottom-4 right-4 z-20 h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-stone-950/80 backdrop-blur-md border border-white/20 flex items-center justify-center space-x-1 sm:space-x-1.5 text-white hover:text-gold-400 hover:bg-stone-900 transition-all duration-300 cursor-pointer shadow-lg hover:scale-105 active:scale-95 text-[10px] sm:text-xs font-semibold uppercase tracking-wider"
                title={language === 'ru' ? 'Открыть во весь экран' : 'Open Fullscreen'}
              >
                <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{language === 'ru' ? 'Смотреть фото' : 'Zoom'}</span>
              </button>
            </div>
          </div>

          {/* Details & Info */}
          <div className="text-center max-w-xl mx-auto">
            <h4 className="font-serif text-lg sm:text-xl text-stone-900 font-semibold mb-1">
              {language === 'ru' ? activeItem.titleRu : activeItem.titleEn}
            </h4>
            <p className="text-[10px] sm:text-xs text-gold-600 font-mono mb-6 tracking-widest uppercase font-semibold">
              {language === 'ru' ? activeItem.keywordsRu : activeItem.keywordsEn}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-stone-200/80 text-left text-xs sm:text-sm text-stone-600 shadow-sm">
              <div className="space-y-1">
                <span className="font-semibold text-stone-950 block mb-1 uppercase tracking-wider text-[11px] text-stone-400 font-mono">{t('gallery.beforeTitle')}</span>
                <p className="font-light leading-relaxed">{activeCategory === 'brows' ? t('gallery.browsBefore') : t('gallery.lipsBefore')}</p>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-stone-200/80 pt-4 sm:pt-0 sm:pl-5 space-y-1">
                <span className="font-semibold text-gold-600 block mb-1 uppercase tracking-wider text-[11px] font-mono">{t('gallery.afterTitle')}</span>
                <p className="font-light leading-relaxed">{activeCategory === 'brows' ? t('gallery.browsAfter') : t('gallery.lipsAfter')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Separator / Header for Grid Gallery */}
        <div className="relative flex items-center justify-center my-20">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-200/75"></div>
          </div>
          <div className="relative bg-[#F5ECE3] px-6 text-gold-500">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* 2. PREMIUM PORTFOLIO GRID GALLERY */}
        <div className="space-y-12">
          {/* Grid Category Toggles */}
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-stone-900 mb-2">
              {language === 'ru' ? 'Премиум Фотогалерея' : 'Luxury Beauty Showcase'}
            </h3>
            <p className="text-stone-500 font-light text-xs sm:text-sm mb-8 max-w-md mx-auto">
              {language === 'ru' 
                ? 'Крупные планы, зажившие результаты, интерьер студии и реальный процесс создания красоты.'
                : 'Close-ups, healed results, studio vibes, and the actual artistry process.'}
            </p>

            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto bg-stone-100 p-1.5 rounded-full border border-stone-200/60 shadow-inner">
              {['all', 'results', 'process', 'studio', 'clients'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedPortfolioCat(cat)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider transition-all duration-300 uppercase cursor-pointer ${
                    selectedPortfolioCat === cat
                      ? 'bg-stone-950 text-white shadow'
                      : 'text-stone-600 hover:text-stone-950 hover:bg-stone-200/50'
                  }`}
                >
                  {getCatLabel(cat)}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => {
                    const items = filteredPortfolio.map(p => ({
                      image: p.image,
                      title: language === 'ru' ? p.titleRu : p.titleEn,
                      desc: language === 'ru' ? p.descRu : p.descEn,
                      category: p.category
                    }));
                    openLightbox(items, index);
                  }}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 border border-stone-200 shadow-sm hover:shadow-xl hover:border-gold-300/60 transition-all duration-300 cursor-pointer"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={language === 'ru' ? item.titleRu : item.titleEn}
                    className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />

                  {/* High-end glassmorphic luxury hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-350 flex flex-col justify-end p-5">
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-gold-400 uppercase mb-1.5 block">
                      {getCatLabel(item.category)}
                    </span>
                    <h5 className="font-serif text-sm sm:text-base font-medium text-white tracking-wide mb-1 leading-tight">
                      {language === 'ru' ? item.titleRu : item.titleEn}
                    </h5>
                    <p className="text-[11px] text-stone-300 font-light leading-relaxed flex items-center gap-1 opacity-90">
                      <span>{language === 'ru' ? item.descRu : item.descEn}</span>
                    </p>
                    <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Static elegant category badge visible before hover on touch devices */}
                  <div className="absolute bottom-3 left-3 bg-stone-950/75 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-md text-[9px] font-semibold text-gold-400 tracking-wider uppercase group-hover:opacity-0 transition-opacity">
                    {getCatLabel(item.category)}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* 3. INSTAGRAM PROMOTIONAL BANNER */}
        <div className="mt-24 bg-gradient-to-tr from-[#F5ECE3] via-[#FAF6F0] to-[#EAE0D5] rounded-[2rem] p-8 sm:p-12 border border-gold-200/40 shadow-sm relative overflow-hidden text-center max-w-4xl mx-auto">
          <div className="absolute -top-12 -right-12 h-32 w-32 bg-gold-200/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 h-32 w-32 bg-gold-200/10 rounded-full blur-2xl" />
          
          <div className="relative max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center justify-center p-3.5 bg-gradient-to-tr from-[#f91e6c] via-[#8a22b7] to-[#fec135] rounded-3xl text-white shadow-md animate-bounce duration-[2.5s]">
              <Instagram className="h-6 w-6" />
            </div>
            
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-stone-900 leading-tight">
              {language === 'ru' ? 'Смотрите видео в Instagram' : 'Watch Live Work on Instagram'}
            </h3>
            
            <p className="text-stone-600 font-light text-sm sm:text-base leading-relaxed">
              {language === 'ru'
                ? 'В нашем аккаунте мы делимся видеозаписями процесса процедур, показываем детальные макросъемки заживших работ, рассказываем о тонкостях ухода и отвечаем на вопросы.'
                : 'We regularly share videos of the live tattooing process, high-definition macro videos of healed works, skin-care tips, and answer direct messages.'}
            </p>

            <div className="pt-2">
              <a
                href="https://instagram.com/sargylana_atamkulova"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-stone-950 hover:bg-gold-600 text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-lg hover:shadow-gold-500/10 hover:scale-103 transition-all duration-300"
              >
                <Instagram className="h-5 w-5 mr-1" />
                <span className="font-mono tracking-wide">@sargylana_atamkulova</span>
              </a>
            </div>

            <div className="pt-4 grid grid-cols-3 gap-2 sm:gap-4 max-w-md mx-auto opacity-75">
              <div className="aspect-square rounded-xl overflow-hidden bg-stone-200 border border-stone-300/40 relative group">
                <img src={eyebrowsCloseupImg} className="w-full h-full object-cover grayscale-[20%]" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-stone-950/20 flex items-center justify-center">
                  <Instagram className="h-4.5 w-4.5 text-white/80" />
                </div>
              </div>
              <div className="aspect-square rounded-xl overflow-hidden bg-stone-200 border border-stone-300/40 relative group">
                <img src={sargylanaWorkingImg} className="w-full h-full object-cover grayscale-[20%]" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-stone-950/20 flex items-center justify-center">
                  <Instagram className="h-4.5 w-4.5 text-white/80" />
                </div>
              </div>
              <div className="aspect-square rounded-xl overflow-hidden bg-stone-200 border border-stone-300/40 relative group">
                <img src={lipsCloseupImg} className="w-full h-full object-cover grayscale-[20%]" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-stone-950/20 flex items-center justify-center">
                  <Instagram className="h-4.5 w-4.5 text-white/80" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 4. IMMERSIVE LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxActive !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-950/98 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            onClick={closeLightbox}
          >
            {/* Top Bar inside Lightbox */}
            <div className="flex items-center justify-between text-white py-2 px-4 relative z-10">
              <span className="font-mono text-xs text-gold-400 tracking-[0.2em] uppercase font-bold">
                {lightboxActive.items[lightboxActive.index].category 
                  ? getCatLabel(lightboxActive.items[lightboxActive.index].category!) 
                  : (language === 'ru' ? 'Просмотр' : 'Viewer')} ({lightboxActive.index + 1} / {lightboxActive.items.length})
              </span>
              <button 
                onClick={closeLightbox}
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Middle slider inside Lightbox */}
            <div className="flex items-center justify-between flex-grow max-w-6xl mx-auto w-full gap-4 relative">
              {/* Prev Button */}
              {lightboxActive.items.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox('prev');
                  }}
                  className="absolute left-2 sm:left-4 z-10 h-11 w-11 rounded-full bg-stone-900/80 border border-white/10 hover:bg-stone-800 flex items-center justify-center text-white hover:text-gold-400 transition-colors cursor-pointer shadow-lg"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}

              {/* Central Frame with swipe support */}
              <div 
                className="w-full h-[60vh] sm:h-[70vh] flex items-center justify-center touch-pan-y"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleLightboxTouchStart}
                onTouchMove={handleLightboxTouchMove}
                onTouchEnd={handleLightboxTouchEnd}
              >
                <motion.img
                  key={lightboxActive.index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={lightboxActive.items[lightboxActive.index].image}
                  alt={lightboxActive.items[lightboxActive.index].title}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              {lightboxActive.items.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox('next');
                  }}
                  className="absolute right-2 sm:right-4 z-10 h-11 w-11 rounded-full bg-stone-900/80 border border-white/10 hover:bg-stone-800 flex items-center justify-center text-white hover:text-gold-400 transition-colors cursor-pointer shadow-lg"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}
            </div>

            {/* Bottom details & Call to Action */}
            <div 
              className="text-center text-white max-w-2xl mx-auto space-y-4 py-4 px-4 relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="font-serif text-lg sm:text-xl font-bold tracking-wide">
                {lightboxActive.items[lightboxActive.index].title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
                {lightboxActive.items[lightboxActive.index].desc}
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-center">
                <button
                  onClick={handleLightboxBook}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gold-500 hover:bg-gold-600 text-stone-950 font-bold text-sm px-6 py-3 rounded-full shadow transition-all duration-300 cursor-pointer"
                >
                  <Calendar className="h-4.5 w-4.5" />
                  <span>{language === 'ru' ? 'Записаться онлайн' : 'Book Online Now'}</span>
                </button>
                <a
                  href="https://instagram.com/sargylana_atamkulova"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-6 py-3 rounded-full border border-white/10 transition-all duration-300"
                >
                  <Instagram className="h-4.5 w-4.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}


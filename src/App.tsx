import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import GoogleMap from './components/GoogleMap';
import Footer from './components/Footer';
import WhatsAppSticky from './components/WhatsAppSticky';
import PreviewHelper from './components/PreviewHelper';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState('brows');
  const [isSimulatedMobile, setIsSimulatedMobile] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobileScreen(window.innerWidth < 1024); // lg breakpoint is 1024px
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const scrollToBooking = (serviceId: string = 'brows') => {
    setSelectedServiceId(serviceId);
    const element = document.getElementById('booking');
    if (element) {
      const offset = 80; // Height of the sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      // In case we are scrolling inside a simulated iframe / container, we scroll the active container
      const simulatedContainer = document.getElementById('simulated-screen-container');
      if (simulatedContainer) {
        simulatedContainer.scrollTo({
          top: element.offsetTop - offset,
          behavior: 'smooth',
        });
      } else {
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }
  };

  const content = (
    <div className="relative min-h-screen bg-[#F5ECE3] overflow-x-hidden font-sans text-stone-800">
      {/* Premium Sticky Navigation */}
      <Navbar onBookClick={() => scrollToBooking('brows')} />

      {/* Hero Section */}
      <Hero onBookClick={() => scrollToBooking('brows')} />

      {/* About Me Section */}
      <AboutMe />

      {/* Services Section */}
      <Services onSelectService={(id) => scrollToBooking(id)} />

      {/* Before/After Interactive Slider Section */}
      <BeforeAfter onBookClick={() => scrollToBooking(selectedServiceId)} />

      {/* Customer Reviews Section */}
      <Reviews />

      {/* Frequently Asked Questions Section */}
      <FAQ />

      {/* Online Live Booking & Custom Calendar Section */}
      <BookingForm 
        selectedServiceId={selectedServiceId} 
        onClearSelectedService={() => setSelectedServiceId('brows')} 
      />

      {/* Contact & Google Maps Section */}
      <GoogleMap />

      {/* Footer Section with Socials and SEO Keywords */}
      <Footer />

      {/* Float Sticky WhatsApp Action Button */}
      <WhatsAppSticky />
    </div>
  );

  return (
    <>
      <PreviewHelper 
        isSimulatedMobile={isSimulatedMobile} 
        setIsSimulatedMobile={setIsSimulatedMobile} 
      />
      
      {isSimulatedMobile && !isMobileScreen ? (
        <div className="min-h-screen bg-stone-100/90 py-24 flex items-center justify-center transition-all duration-300">
          <div className="relative w-[375px] h-[812px] bg-[#F5ECE3] border-[12px] border-stone-950 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
            {/* Speaker/Notch Area */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-stone-950 rounded-b-2xl z-50 flex items-center justify-center pointer-events-none">
              <div className="w-12 h-1 bg-stone-800 rounded-full" />
            </div>
            
            {/* Actual Content Container */}
            <div 
              id="simulated-screen-container"
              className="flex-1 overflow-y-auto overflow-x-hidden relative" 
              style={{ transform: 'translate3d(0, 0, 0)' }}
            >
              {content}
            </div>
          </div>
        </div>
      ) : (
        content
      )}
    </>
  );
}

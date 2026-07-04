import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, Check, Sparkles, User, Phone, Mail, MessageSquare, Trash2 } from 'lucide-react';
import { servicesData } from '../data';
import { useLanguage } from '../context/LanguageContext';

interface BookingFormProps {
  selectedServiceId: string;
  onClearSelectedService: () => void;
}

interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceName: string;
  dateStr: string;
  timeSlot: string;
  comments: string;
  timestamp: string;
}

const TIME_SLOTS = ['10:00', '13:00', '16:00', '19:00'];

export default function BookingForm({ selectedServiceId, onClearSelectedService }: BookingFormProps) {
  const { language, t } = useLanguage();

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || 'brows');
  const [comments, setComments] = useState('');
  
  // Custom Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedTime, setSelectedTime] = useState('13:00');
  
  // Submission States
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingsList, setBookingsList] = useState<Reservation[]>([]);
  const [lastBooking, setLastBooking] = useState<Reservation | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  // Load existing bookings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('aura_pmu_bookings');
    if (saved) {
      try {
        setBookingsList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save bookings to localStorage
  const saveBookings = (updatedList: Reservation[]) => {
    setBookingsList(updatedList);
    localStorage.setItem('aura_pmu_bookings', JSON.stringify(updatedList));
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    return { firstDayIndex, totalDays };
  };

  const handlePrevMonth = () => {
    const prev = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    const today = new Date();
    if (prev.getMonth() >= today.getMonth() || prev.getFullYear() > today.getFullYear()) {
      setCurrentDate(prev);
    }
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const selectDay = (day: number) => {
    const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected >= today) {
      setSelectedDate(selected);
      setValidationError(null);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !selectedDate || !selectedTime) {
      setValidationError(
        language === 'ru' 
          ? 'Пожалуйста, заполните Имя, Телефон и выберите Дату/Время.' 
          : 'Please enter Name, Phone and select Date/Time.'
      );
      return;
    }

    const selectedService = servicesData.find(s => s.id === serviceId);
    const serviceName = selectedService 
      ? (language === 'ru' ? selectedService.titleRu : selectedService.titleEn) 
      : 'Permanent Makeup';

    const dateStr = selectedDate.toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });

    const newBooking: Reservation = {
      id: `booking-${Date.now()}`,
      name,
      phone,
      email,
      serviceId,
      serviceName,
      dateStr,
      timeSlot: selectedTime,
      comments,
      timestamp: new Date().toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US')
    };

    const updated = [newBooking, ...bookingsList];
    saveBookings(updated);
    setLastBooking(newBooking);
    setIsSuccess(true);
    setValidationError(null);
    onClearSelectedService();

    // Reset Form fields
    setName('');
    setPhone('');
    setEmail('');
    setComments('');
  };

  const deleteBooking = (id: string) => {
    const filtered = bookingsList.filter(b => b.id !== id);
    saveBookings(filtered);
  };

  // Helper calendar calculations
  const { firstDayIndex, totalDays } = getDaysInMonth(currentDate);
  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
  const monthName = currentDate.toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', { month: 'long', year: 'numeric' });
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const ruWeekDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const enWeekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const weekDays = language === 'ru' ? ruWeekDays : enWeekDays;

  return (
    <section id="booking" className="py-24 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-gold-600 mb-3">
            <CalendarIcon className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-wider uppercase">{t('book.badge')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-4">
            {t('book.title1')} <span className="font-serif italic text-gold-600 font-normal">{t('book.title2')}</span>
          </h2>
          <p className="text-stone-500 font-light max-w-xl mx-auto text-base sm:text-lg">
            {t('book.desc')}
          </p>
        </div>

        {validationError && (
          <div className="max-w-md mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl text-center">
            {validationError}
          </div>
        )}

        <div className="max-w-5xl mx-auto bg-[#F5ECE3] border border-stone-200/80 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Side: Custom Calendar Selection */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-stone-900 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-lg font-medium text-gold-300 flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2 text-gold-400" />
                  {t('book.step1')}
                </h3>
                <div className="flex items-center space-x-1">
                  <button 
                    onClick={handlePrevMonth}
                    disabled={currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear()}
                    className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-30 cursor-pointer"
                    aria-label="Previous Month"
                  >
                    &larr;
                  </button>
                  <span className="text-xs uppercase font-semibold text-stone-300 font-mono px-1">
                    {monthName}
                  </span>
                  <button 
                    onClick={handleNextMonth}
                    className="p-1.5 hover:bg-white/10 rounded-lg cursor-pointer"
                    aria-label="Next Month"
                  >
                    &rarr;
                  </button>
                </div>
              </div>

              {/* Day Labels */}
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase font-bold text-stone-400 mb-2">
                {weekDays.map((wd, i) => (
                  <span key={i}>{wd}</span>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1.5 text-center text-sm font-light">
                {/* Pad first week */}
                {Array.from({ length: firstDayIndex }).map((_, idx) => (
                  <div key={`empty-${idx}`} />
                ))}

                {/* Days */}
                {daysArray.map((day) => {
                  const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                  const isPast = checkDate < today;
                  const isSelected = selectedDate && 
                    selectedDate.getDate() === day && 
                    selectedDate.getMonth() === currentDate.getMonth() && 
                    selectedDate.getFullYear() === currentDate.getFullYear();
                  
                  return (
                    <button
                      key={`day-${day}`}
                      onClick={() => selectDay(day)}
                      disabled={isPast}
                      className={`h-9 w-9 mx-auto rounded-full flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'bg-gold-500 text-stone-900 font-bold shadow-lg shadow-gold-500/20' 
                          : isPast 
                            ? 'text-stone-600 cursor-not-allowed line-through' 
                            : 'hover:bg-white/15 text-stone-100'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Time Slots Selection */}
              <div className="mt-8">
                <h3 className="font-serif text-lg font-medium text-gold-300 flex items-center mb-4">
                  <Clock className="h-5 w-5 mr-2 text-gold-400" />
                  {t('book.step2')}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 rounded-xl font-medium text-sm transition-all cursor-pointer ${
                        selectedTime === slot
                          ? 'bg-gold-500 text-stone-900 font-bold shadow-md'
                          : 'bg-white/10 text-stone-200 hover:bg-white/15'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Summary Card */}
            {selectedDate && (
              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="text-[10px] text-gold-400 font-mono tracking-widest block mb-1">{t('book.selectedTime')}</span>
                <p className="text-sm font-light text-stone-200">
                  {selectedDate.toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })} в <strong className="text-gold-400 font-serif text-base">{selectedTime}</strong>
                </p>
              </div>
            )}
          </div>

          {/* Right Side: Form details */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-5"
                >
                  <h3 className="font-serif text-xl font-medium text-stone-900 pb-3 border-b border-stone-200">
                    {t('book.step3')}
                  </h3>

                  {/* Service Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                      {t('book.labelService')}
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors"
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.id}>
                          {language === 'ru' ? s.titleRu : s.titleEn} — {s.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                      {t('book.labelName')}
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 h-4.5 w-4.5 text-stone-400" />
                      <input
                        type="text"
                        required
                        placeholder={t('book.placeholderName')}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl pl-11 pr-4 py-3 text-stone-800 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                      {t('book.labelPhone')}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-3.5 h-4.5 w-4.5 text-stone-400" />
                      <input
                        type="tel"
                        required
                        placeholder={t('book.placeholderPhone')}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl pl-11 pr-4 py-3 text-stone-800 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                      {t('book.labelEmail')}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-stone-400" />
                      <input
                        type="email"
                        placeholder={t('book.placeholderEmail')}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl pl-11 pr-4 py-3 text-stone-800 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Comments */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                      {t('book.labelComments')}
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-3.5 h-4.5 w-4.5 text-stone-400" />
                      <textarea
                        rows={3}
                        placeholder={t('book.placeholderComments')}
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl pl-11 pr-4 py-3 text-stone-800 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-stone-900 hover:bg-gold-600 text-white py-4 rounded-xl font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-gold-500/10 active:scale-98 cursor-pointer"
                  >
                    {t('book.submitBtn')}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8 px-4"
                >
                  <div className="h-16 w-16 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 mx-auto mb-6">
                    <Check className="h-8 w-8" />
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 mb-3">
                    {t('book.successTitle')}
                  </h3>
                  <p className="text-stone-600 font-light text-base sm:text-lg mb-6 leading-relaxed max-w-md mx-auto">
                    {t('book.successDesc')}
                  </p>

                  {lastBooking && (
                    <div className="bg-white p-5 rounded-2xl border border-stone-200 text-left max-w-sm mx-auto mb-8 space-y-2">
                      <span className="text-[10px] font-mono tracking-widest text-gold-600 block mb-1">{t('book.detailsTitle')}</span>
                      <p className="text-xs text-stone-500"><strong className="text-stone-700">{t('book.detailsName')}</strong> {lastBooking.name}</p>
                      <p className="text-xs text-stone-500"><strong className="text-stone-700">{t('book.detailsService')}</strong> {lastBooking.serviceName}</p>
                      <p className="text-xs text-stone-500"><strong className="text-stone-700">{t('book.detailsDate')}</strong> {lastBooking.dateStr}</p>
                      <p className="text-xs text-stone-500"><strong className="text-stone-700">{t('book.detailsTime')}</strong> {lastBooking.timeSlot}</p>
                    </div>
                  )}

                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-sm text-gold-600 font-medium hover:text-gold-700 underline underline-offset-4 cursor-pointer"
                  >
                    {t('book.bookAgain')}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Dynamic bookings demonstration (to let users see/test persistence) */}
        {bookingsList.length > 0 && (
          <div className="max-w-xl mx-auto mt-12 pt-12 border-t border-stone-200">
            <h4 className="font-serif text-lg font-medium text-stone-900 mb-4 flex items-center">
              <Sparkles className="h-4 w-4 mr-2 text-gold-500" />
              {t('book.savedTitle')} ({bookingsList.length}):
            </h4>
            <div className="space-y-3">
              {bookingsList.map((b) => (
                <div 
                  key={b.id} 
                  className="bg-stone-50 border border-stone-200 p-4 rounded-xl flex items-center justify-between"
                >
                  <div className="text-xs space-y-0.5">
                    <p className="font-semibold text-stone-900">{b.name} ({b.phone})</p>
                    <p className="text-gold-700 font-medium">{b.serviceName}</p>
                    <p className="text-stone-500">{b.dateStr} в {b.timeSlot}</p>
                  </div>
                  <button 
                    onClick={() => deleteBooking(b.id)}
                    className="p-1.5 text-stone-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                    title={language === 'ru' ? 'Удалить запись' : 'Delete booking'}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}


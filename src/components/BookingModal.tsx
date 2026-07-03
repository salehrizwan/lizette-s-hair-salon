import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Calendar, Clock, User, Scissors, Sparkles, 
  CheckCircle, ChevronRight, Phone, Mail, FileText, 
  Check, Trash2, CalendarDays, Ticket 
} from 'lucide-react';
import { SERVICES, STYLISTS } from '../data';
import { Service, Stylist, Appointment } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

const AVAILABLE_TIMES = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', 
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', 
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', 
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM'
];

export default function BookingModal({ isOpen, onClose, initialServiceId }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // Client Form
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Local Appointments State
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);
  const [viewTab, setViewTab] = useState<'book' | 'my-bookings'>('book');

  // Load existing bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem('lizette_appointments');
    if (saved) {
      try {
        setMyAppointments(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Pre-select service if passed
  useEffect(() => {
    if (initialServiceId && isOpen) {
      const s = SERVICES.find(srv => srv.id === initialServiceId);
      if (s) {
        setSelectedService(s);
        setStep(2); // Jump to stylist selection
      }
    } else if (isOpen) {
      // Reset form states when opened fresh
      setStep(1);
      setSelectedService(null);
      setSelectedStylist(null);
      setSelectedDate('');
      setSelectedTime('');
      setViewTab('book');
    }
  }, [initialServiceId, isOpen]);

  const handleBook = () => {
    if (!selectedService || !selectedStylist || !selectedDate || !selectedTime || !clientName || !clientPhone) {
      return;
    }

    const newAppointment: Appointment = {
      id: 'apt-' + Math.random().toString(36).substr(2, 9),
      clientName,
      clientPhone,
      clientEmail,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      date: selectedDate,
      time: selectedTime,
      stylistId: selectedStylist.id,
      stylistName: selectedStylist.name,
      notes,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newAppointment, ...myAppointments];
    setMyAppointments(updated);
    localStorage.setItem('lizette_appointments', JSON.stringify(updated));
    setStep(5); // Success confirmation step
  };

  const handleCancelAppointment = (id: string) => {
    const updated = myAppointments.map(apt => {
      if (apt.id === id) {
        return { ...apt, status: 'cancelled' as const };
      }
      return apt;
    });
    setMyAppointments(updated);
    localStorage.setItem('lizette_appointments', JSON.stringify(updated));
  };

  // Date limit (today up to 30 days in the future, skipping Sundays)
  const getDateOptions = () => {
    const options = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      // Skip Sundays (salon is closed on Sundays)
      if (d.getDay() !== 0) {
        const value = d.toISOString().split('T')[0];
        const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        options.push({ value, label });
      }
    }
    return options;
  };

  if (!isOpen) return null;

  return (
    <div id="booking-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        {/* Header with theme color */}
        <div className="bg-brand-charcoal text-white p-6 border-b border-stone-800 flex justify-between items-center">
          <div>
            <span className="font-display tracking-widest text-xs uppercase text-brand-pink-400 font-bold block mb-1">
              Lizette's Hair Salon
            </span>
            <h3 className="text-xl font-serif text-white">
              {viewTab === 'book' ? 'Instant Online Booking' : 'Your Appointments'}
            </h3>
          </div>
          <button 
            id="close-booking-modal"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-stone-100 bg-stone-50">
          <button
            id="tab-book"
            onClick={() => setViewTab('book')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-all duration-300 flex items-center justify-center gap-2 ${
              viewTab === 'book' 
                ? 'border-brand-pink-600 text-brand-pink-600 bg-white' 
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Calendar size={16} />
            Book a Service
          </button>
          <button
            id="tab-my-bookings"
            onClick={() => setViewTab('my-bookings')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-all duration-300 flex items-center justify-center gap-2 relative ${
              viewTab === 'my-bookings' 
                ? 'border-brand-pink-600 text-brand-pink-600 bg-white' 
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Ticket size={16} />
            My Bookings
            {myAppointments.filter(a => a.status === 'confirmed').length > 0 && (
              <span className="absolute top-2.5 right-6 px-1.5 py-0.5 text-[10px] font-bold text-white bg-brand-pink-600 rounded-full animate-pulse">
                {myAppointments.filter(a => a.status === 'confirmed').length}
              </span>
            )}
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-stone-50/50">
          {viewTab === 'my-bookings' ? (
            <div className="space-y-4">
              {myAppointments.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
                    <CalendarDays size={28} />
                  </div>
                  <h4 className="text-lg font-serif text-stone-800 mb-1">No appointments yet</h4>
                  <p className="text-sm text-stone-500 max-w-sm mx-auto mb-6">
                    Book an appointment with Lizette, Rossie, or Sofia to look and feel your absolute best!
                  </p>
                  <button
                    id="book-first-app"
                    onClick={() => setViewTab('book')}
                    className="px-6 py-2.5 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-full text-sm font-medium tracking-wide transition-colors duration-300"
                  >
                    Book Your First Service
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {myAppointments.map((apt) => (
                    <div 
                      key={apt.id} 
                      className={`p-5 rounded-2xl bg-white shadow-sm border ${
                        apt.status === 'cancelled' ? 'border-stone-200 bg-stone-100/50 opacity-70' : 'border-brand-pink-100/60'
                      } relative overflow-hidden transition-all`}
                    >
                      {/* Status indicator pill */}
                      <div className="absolute top-5 right-5 flex items-center gap-2">
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${
                          apt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-stone-200 text-stone-600'
                        }`}>
                          {apt.status}
                        </span>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className="p-3 bg-brand-pink-50 text-brand-pink-600 rounded-xl">
                          <Scissors size={20} />
                        </div>
                        <div className="space-y-1 pr-16">
                          <h4 className="font-serif font-semibold text-stone-900">{apt.serviceName}</h4>
                          <p className="text-xs text-stone-500 flex items-center gap-1">
                            <User size={12} /> Stylist: <strong className="text-stone-700">{apt.stylistName}</strong>
                          </p>
                          <p className="text-xs text-stone-500 flex items-center gap-1">
                            <Calendar size={12} /> {new Date(apt.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })} at {apt.time}
                          </p>
                          <p className="text-xs text-brand-pink-600 font-medium">
                            Total: {apt.servicePrice} (Pay in salon)
                          </p>
                          {apt.notes && (
                            <p className="text-xs italic text-stone-400 mt-1">
                              Note: "{apt.notes}"
                            </p>
                          )}
                        </div>
                      </div>

                      {apt.status === 'confirmed' && (
                        <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                          <div className="text-[10px] text-stone-400 font-mono">
                            ID: {apt.id.toUpperCase()}
                          </div>
                          <button
                            id={`cancel-apt-${apt.id}`}
                            onClick={() => handleCancelAppointment(apt.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg transition-colors font-medium border border-rose-100"
                          >
                            <Trash2 size={12} />
                            Cancel Appointment
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            // Booking Wizard Content
            <div>
              {/* Progress Stepper */}
              {step <= 4 && (
                <div className="flex justify-between items-center mb-6 px-4">
                  {[1, 2, 3, 4].map((num) => {
                    const stepTitles = ["Service", "Stylist", "Date & Time", "Details"];
                    return (
                      <div key={num} className="flex items-center flex-1 last:flex-none">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                            step === num 
                              ? 'bg-brand-pink-600 text-white ring-4 ring-brand-pink-100' 
                              : step > num 
                                ? 'bg-brand-charcoal text-white' 
                                : 'bg-stone-200 text-stone-500'
                          }`}>
                            {step > num ? <Check size={14} /> : num}
                          </div>
                          <span className={`text-[10px] mt-1 font-medium whitespace-nowrap hidden sm:block ${
                            step === num ? 'text-brand-pink-600 font-semibold' : 'text-stone-400'
                          }`}>
                            {stepTitles[num - 1]}
                          </span>
                        </div>
                        {num < 4 && (
                          <div className={`h-[2px] mx-2 flex-1 transition-all duration-300 ${
                            step > num ? 'bg-brand-charcoal' : 'bg-stone-200'
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Step 1: Service Selection */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="text-base font-serif font-medium text-stone-800 mb-3">
                    Select a service to begin:
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {SERVICES.map((srv) => (
                      <button
                        key={srv.id}
                        id={`select-srv-${srv.id}`}
                        onClick={() => {
                          setSelectedService(srv);
                          setStep(2);
                        }}
                        className={`w-full p-4 rounded-2xl border text-left flex justify-between items-center transition-all ${
                          selectedService?.id === srv.id 
                            ? 'border-brand-pink-600 bg-brand-pink-50/30 ring-1 ring-brand-pink-600' 
                            : 'border-stone-200 bg-white hover:border-brand-pink-300 hover:shadow-sm'
                        }`}
                      >
                        <div className="space-y-1 pr-4">
                          <div className="font-semibold text-stone-950 flex items-center gap-1.5">
                            {srv.name}
                            <span className="text-[10px] text-brand-pink-600 bg-brand-pink-100/50 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                              {srv.category}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 line-clamp-2">{srv.description}</p>
                          <div className="flex gap-4 text-xs font-medium text-stone-400">
                            <span className="flex items-center gap-1 text-stone-600">
                              <Clock size={12} /> {srv.duration}
                            </span>
                          </div>
                        </div>
                        <div className="text-right pl-4 border-l border-stone-100 flex flex-col items-end shrink-0 justify-center">
                          <span className="text-lg font-serif font-bold text-brand-charcoal">{srv.price}</span>
                          <span className="text-[10px] text-brand-pink-600 font-semibold flex items-center gap-0.5">
                            Select <ChevronRight size={10} />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Stylist Selection */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-base font-serif font-medium text-stone-800">
                      Choose your expert stylist:
                    </h4>
                    <button 
                      onClick={() => setStep(1)} 
                      className="text-xs text-brand-pink-600 hover:underline"
                    >
                      &larr; Change Service
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Stylist cards */}
                    {STYLISTS.map((sty) => (
                      <button
                        key={sty.id}
                        id={`select-sty-${sty.id}`}
                        onClick={() => {
                          setSelectedStylist(sty);
                          setStep(3);
                        }}
                        className={`p-4 rounded-2xl border text-left flex flex-col items-center transition-all ${
                          selectedStylist?.id === sty.id 
                            ? 'border-brand-pink-600 bg-brand-pink-50/20 ring-1 ring-brand-pink-600' 
                            : 'border-stone-200 bg-white hover:border-brand-pink-300 hover:shadow-sm'
                        }`}
                      >
                        <img 
                          src={sty.image} 
                          alt={sty.name} 
                          className="w-20 h-20 rounded-full object-cover border-2 border-brand-pink-100 mb-3 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <h5 className="font-serif font-bold text-stone-900 text-sm text-center">{sty.name}</h5>
                        <p className="text-xs text-brand-pink-600 font-medium text-center mb-1">{sty.role}</p>
                        <p className="text-[11px] text-stone-400 text-center mb-3 line-clamp-2 px-1">
                          {sty.bio}
                        </p>
                        <div className="mt-auto w-full border-t border-stone-100 pt-3 flex justify-between items-center text-[10px] text-stone-500 font-medium">
                          <span>Rating: ⭐ {sty.rating}</span>
                          <span className="text-brand-pink-600">Select &rarr;</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    id="select-any-stylist"
                    onClick={() => {
                      // Select random stylist
                      const randomStylist = STYLISTS[Math.floor(Math.random() * STYLISTS.length)];
                      setSelectedStylist({
                        ...randomStylist,
                        id: 'any',
                        name: 'Any Available Stylist (Lizette, Rossie, Sofia)',
                        role: 'Team Specialist'
                      });
                      setStep(3);
                    }}
                    className="w-full py-3 border border-dashed border-brand-pink-300 hover:border-brand-pink-600 bg-brand-pink-50/10 hover:bg-brand-pink-50/20 rounded-2xl text-center text-sm font-semibold text-brand-pink-600 transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    <Sparkles size={16} />
                    Let us match you with Any Stylist
                  </button>
                </div>
              )}

              {/* Step 3: Date & Time Selection */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <h4 className="text-base font-serif font-medium text-stone-800">
                      Select date and arrival time:
                    </h4>
                    <button 
                      onClick={() => setStep(2)} 
                      className="text-xs text-brand-pink-600 hover:underline"
                    >
                      &larr; Change Stylist
                    </button>
                  </div>

                  {/* Summary element */}
                  <div className="p-3 bg-stone-100 rounded-xl text-xs flex justify-between text-stone-600 border border-stone-200">
                    <div>
                      Service: <strong className="text-stone-950">{selectedService?.name}</strong>
                    </div>
                    <div>
                      Stylist: <strong className="text-stone-950">{selectedStylist?.name}</strong>
                    </div>
                  </div>

                  {/* Date Picker Grid */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      1. Choose Date:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {getDateOptions().map((opt) => (
                        <button
                          key={opt.value}
                          id={`select-date-${opt.value}`}
                          onClick={() => {
                            setSelectedDate(opt.value);
                            setSelectedTime(''); // Reset time on date change
                          }}
                          className={`py-2 px-1 rounded-xl text-xs text-center border font-medium transition-all ${
                            selectedDate === opt.value
                              ? 'bg-brand-charcoal text-white border-brand-charcoal font-bold'
                              : 'bg-white text-stone-600 border-stone-200 hover:border-brand-pink-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Picker Grid */}
                  {selectedDate && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-2"
                    >
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                        2. Select Time:
                      </label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {AVAILABLE_TIMES.map((t) => (
                          <button
                            key={t}
                            id={`select-time-${t.replace(' ', '_')}`}
                            onClick={() => setSelectedTime(t)}
                            className={`py-2 rounded-xl text-xs text-center border font-semibold transition-all ${
                              selectedTime === t
                                ? 'bg-brand-pink-600 text-white border-brand-pink-600 shadow-sm'
                                : 'bg-white text-stone-600 border-stone-200 hover:border-brand-pink-300'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Continue Button */}
                  <div className="pt-4 border-t border-stone-100 flex justify-end">
                    <button
                      id="date-time-continue"
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => setStep(4)}
                      className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide flex items-center gap-1.5 transition-all ${
                        selectedDate && selectedTime
                          ? 'bg-brand-charcoal hover:bg-brand-pink-600 text-white shadow-md'
                          : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      }`}
                    >
                      Continue to Details
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Form & Final Review */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-base font-serif font-medium text-stone-800">
                      Complete your booking details:
                    </h4>
                    <button 
                      onClick={() => setStep(3)} 
                      className="text-xs text-brand-pink-600 hover:underline"
                    >
                      &larr; Back to Schedule
                    </button>
                  </div>

                  {/* Review ticket */}
                  <div className="p-4 bg-stone-900 text-stone-100 rounded-2xl border border-stone-800 space-y-3 font-sans shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 bg-brand-pink-600 text-white rounded-bl-xl text-[10px] uppercase font-bold tracking-wider">
                      Selected
                    </div>
                    <h5 className="font-serif text-lg text-white border-b border-stone-800 pb-2 mb-2">Booking Summary</h5>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                      <div className="text-stone-400">Service:</div>
                      <div className="text-right font-medium text-white">{selectedService?.name}</div>
                      
                      <div className="text-stone-400">Stylist:</div>
                      <div className="text-right font-medium text-white">{selectedStylist?.name}</div>
                      
                      <div className="text-stone-400">Date & Time:</div>
                      <div className="text-right font-medium text-brand-pink-400">
                        {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {selectedTime}
                      </div>

                      <div className="text-stone-400">Estimated Duration:</div>
                      <div className="text-right text-stone-200">{selectedService?.duration}</div>
                      
                      <div className="text-stone-400 border-t border-stone-800 pt-2 mt-1">Amount Due:</div>
                      <div className="text-right font-serif text-lg font-bold text-white border-t border-stone-800 pt-2 mt-1">
                        {selectedService?.price}
                        <span className="text-[10px] font-sans font-normal text-stone-400 block">Pay at Salon</span>
                      </div>
                    </div>
                  </div>

                  {/* Forms input */}
                  <form onSubmit={(e) => { e.preventDefault(); handleBook(); }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                          Your Name *
                        </label>
                        <div className="relative">
                          <User size={16} className="absolute left-3.5 top-3 text-stone-400" />
                          <input
                            type="text"
                            id="book-input-name"
                            required
                            placeholder="Lizette Ramirez"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-pink-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone size={16} className="absolute left-3.5 top-3 text-stone-400" />
                          <input
                            type="tel"
                            id="book-input-phone"
                            required
                            placeholder="(817) 744-0962"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-pink-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Email Address (Optional)
                      </label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3.5 top-3 text-stone-400" />
                        <input
                          type="email"
                          id="book-input-email"
                          placeholder="yourname@gmail.com"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-pink-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Special Instructions or Requests
                      </label>
                      <div className="relative">
                        <FileText size={16} className="absolute left-3.5 top-3 text-stone-400" />
                        <textarea
                          placeholder="E.g., I want an extreme transformational haircut / styling preferences..."
                          value={notes}
                          id="book-input-notes"
                          onChange={(e) => setNotes(e.target.value)}
                          rows={2}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-pink-500"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                      <p className="text-[11px] text-stone-500 max-w-xs">
                        * By clicking confirm, you are reserving an live booking at our Haltom City salon location. No card required today.
                      </p>
                      <button
                        type="submit"
                        id="book-confirm-button"
                        className="px-8 py-3 bg-brand-pink-600 hover:bg-brand-pink-700 text-white rounded-full font-bold tracking-wider text-sm transition-all duration-300 shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Step 5: Success Ticket Presentation */}
              {step === 5 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4"
                >
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-100 mb-2">
                    <CheckCircle size={36} className="animate-bounce" />
                  </div>
                  <h4 className="text-2xl font-serif text-stone-900 font-bold">Appointment Confirmed!</h4>
                  <p className="text-sm text-stone-600 max-w-md mx-auto">
                    Thank you {clientName}, we've successfully reserved your spot. Below is your salon entry receipt stub. See you soon!
                  </p>

                  {/* Digital Ticket Stub Visual */}
                  <div className="max-w-sm mx-auto bg-stone-900 text-white rounded-2xl overflow-hidden shadow-lg border border-stone-800 text-left font-sans">
                    {/* Salon Header */}
                    <div className="p-4 bg-brand-pink-600 text-center relative">
                      <div className="absolute top-1 left-4 text-[9px] text-pink-100 tracking-widest font-mono uppercase font-semibold">Lizette's Hair Salon</div>
                      <h5 className="font-serif text-lg font-bold text-white mt-1">E-APPOINTMENT PASS</h5>
                      <div className="text-[9px] text-pink-100 font-mono tracking-wider mt-0.5">HALTOM CITY, TX</div>
                    </div>

                    {/* Ticket Details */}
                    <div className="p-5 space-y-3.5 text-xs relative border-b-2 border-dashed border-stone-800">
                      <div className="grid grid-cols-2 gap-y-3">
                        <div>
                          <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Client</span>
                          <span className="text-white font-semibold text-sm">{clientName}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Stylist</span>
                          <span className="text-white font-semibold text-sm">{selectedStylist?.name.split(' ')[0]}</span>
                        </div>

                        <div>
                          <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Date</span>
                          <span className="text-white font-semibold">{selectedDate && new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Arrival Time</span>
                          <span className="text-brand-pink-400 font-bold">{selectedTime}</span>
                        </div>
                      </div>

                      <div className="border-t border-stone-800/80 pt-3">
                        <span className="text-stone-400 block text-[9px] uppercase font-bold tracking-wider">Reserved Service</span>
                        <span className="text-white font-medium text-xs">{selectedService?.name}</span>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-stone-400">{selectedService?.duration}</span>
                          <span className="text-brand-pink-400 font-serif font-bold text-sm">{selectedService?.price}</span>
                        </div>
                      </div>
                    </div>

                    {/* Ticket Footer / Barcode decoration */}
                    <div className="p-4 bg-stone-950 text-center">
                      <div className="h-10 bg-white rounded flex items-center justify-center p-2 mx-auto max-w-[200px] select-none opacity-80 mb-2">
                        {/* Fake barcode bars */}
                        <div className="flex gap-[2px] items-stretch h-full w-full">
                          {[2,1,3,1,4,1,2,3,1,2,4,1,3,1,2,1,4,1,3,2,1].map((w, idx) => (
                            <div key={idx} className="bg-black flex-1" style={{ flexGrow: w }} />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-stone-500 font-mono tracking-widest block">PASS_#{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-center gap-3">
                    <button
                      id="view-all-bookings"
                      onClick={() => setViewTab('my-bookings')}
                      className="px-5 py-2 border border-stone-200 hover:border-stone-800 rounded-full text-xs font-semibold text-stone-700 transition-all"
                    >
                      View All My Bookings
                    </button>
                    <button
                      id="finish-booking"
                      onClick={onClose}
                      className="px-6 py-2 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-full text-xs font-semibold transition-all"
                    >
                      Back to Home
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

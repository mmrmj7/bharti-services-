import React, { useState, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ServiceModal from './components/ServiceModal';
import Toast from './components/Toast';

export default function App() {
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    service: '',
    packageName: '',
  });
  const [selectedService, setSelectedService] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((title, message) => {
    setToast({ title, message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 5500);
  }, []);

  const openBooking = useCallback((service = '', packageName = '') => {
    setBookingState({ isOpen: true, service, packageName });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleBookingConfirmed = useCallback(
    (booking) => {
      showToast(
        'Service Booking Confirmed!',
        `ID ${booking.bookingId}: ${booking.service} scheduled for ${booking.date} (${booking.timeSlot}).`
      );
    },
    [showToast]
  );

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A]">
      <Navbar onBookClick={() => openBooking()} />

      <main>
        <Hero onBookClick={() => openBooking()} />
        <Services onSelectService={setSelectedService} />
        <About onBookClick={() => openBooking()} />
        <WhyChooseUs />
        <HowItWorks />
        <Pricing
          onBookPackage={(serviceName, packageName) => openBooking(serviceName, packageName)}
        />
        <Gallery />
        <Testimonials />
        <FAQ onBookClick={() => openBooking()} />
        <Contact onShowToast={showToast} />
      </main>

      <Footer
        onBookClick={() => openBooking()}
        onSelectService={setSelectedService}
      />

      <BookingModal
        isOpen={bookingState.isOpen}
        initialService={bookingState.service}
        initialPackage={bookingState.packageName}
        onClose={closeBooking}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceTitle) => openBooking(serviceTitle)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

import { AnimatePresence, MotionConfig } from 'framer-motion';
import { usePageMotion } from './motion/use-page-motion';
import { useCallback, useState } from 'react';
import BottomCtaSection from './components/bottom-cta-section';
import Footer from './components/footer';
import HeroSection from './components/hero-section';
import Navbar from './components/navbar';
import ServiceDetailModal from './components/service-detail-modal';
import ServicesSection from './components/services-section';
import SpecialistsSection from './components/specialists-section';
import StoriesSection from './components/stories-section';
import WhoWeAreSection from './components/who-we-are-section';
import type { AppointmentRecord, DoctorItem, ServiceItem } from './data/clinic-data';
import type { PageKey } from './data/navigation';
import AboutPage from './pages/about-page';
import GalleryPage from './pages/gallery-page';
import ServicesPage from './pages/services-page';

const STORAGE_KEY = 'medicare_plus_appointments';

function saveAppointment(record: AppointmentRecord) {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const appointments: unknown = stored ? JSON.parse(stored) : [];
    if (Array.isArray(appointments)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...appointments]));
    }
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

export default function App({ currentPage }: { currentPage: PageKey }) {
  const { root, enabled, scrollToBooking } = usePageMotion();
  const [detail, setDetail] = useState<ServiceItem | DoctorItem | null>(null);
  const [bookingDepartment, setBookingDepartment] = useState<string>();

  const closeDetail = useCallback(() => setDetail(null), []);

  const handleBookDepartment = (department: string) => {
    setBookingDepartment(department);
    scrollToBooking();
  };

  return (
    <MotionConfig
      reducedMotion={enabled ? 'never' : 'always'}
      transition={enabled ? { duration: 0.4 } : { duration: 0 }}
    >
      <div ref={root} className="min-h-screen w-full bg-canvas text-slate-ink">
        <Navbar currentPage={currentPage} onContactClick={scrollToBooking} />

        <main className="w-full">
          {currentPage === 'about' && (
            <AboutPage onSelectDoctor={setDetail} onBookClick={scrollToBooking} />
          )}

          {currentPage === 'services' && (
            <ServicesPage onBookDepartment={handleBookDepartment} onSelectService={setDetail} />
          )}

          {currentPage === 'gallery' && <GalleryPage />}

          {currentPage === 'home' && (
            <>
              <HeroSection
                selectedDepartment={bookingDepartment}
                onBookingSuccess={saveAppointment}
              />
              <WhoWeAreSection onBookClick={scrollToBooking} />
              <ServicesSection onSelectService={setDetail} />
              <StoriesSection />
              <SpecialistsSection onSelectDoctor={setDetail} />
            </>
          )}

          <BottomCtaSection
            key={currentPage}
            selectedDepartment={bookingDepartment}
            onBookingSuccess={saveAppointment}
          />
        </main>

        <Footer onSelectService={setDetail} />

        <AnimatePresence initial={false}>
          {detail && (
            <ServiceDetailModal
              detail={detail}
              onClose={closeDetail}
              onBookDepartment={handleBookDepartment}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

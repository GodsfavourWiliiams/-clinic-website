import { useCallback, useEffect, useState } from 'react';
import BottomCtaSection from './components/BottomCtaSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ServiceDetailModal from './components/ServiceDetailModal';
import ServicesSection from './components/ServicesSection';
import SpecialistsSection from './components/SpecialistsSection';
import StoriesSection from './components/StoriesSection';
import WhoWeAreSection from './components/WhoWeAreSection';
import type { AppointmentRecord, DoctorItem, ServiceItem } from './data/clinicData';
import { pageFromHash, SITE_LINKS, type PageKey } from './data/navigation';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ServicesPage from './pages/ServicesPage';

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

function scrollToBooking() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => pageFromHash(window.location.hash));
  const [detail, setDetail] = useState<ServiceItem | DoctorItem | null>(null);
  const [bookingDepartment, setBookingDepartment] = useState<string>();

  useEffect(() => {
    const onHashChange = () => setCurrentPage(pageFromHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageKey) => {
    const link = SITE_LINKS.find((item) => item.page === page);
    if (link && window.location.hash !== link.href) {
      window.location.hash = link.href;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetail = useCallback(() => setDetail(null), []);

  const handleBookDepartment = (department: string) => {
    setBookingDepartment(department);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen w-full bg-canvas text-slate-ink">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} onContactClick={scrollToBooking} />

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

      <Footer onSelectService={setDetail} onNavigate={navigateTo} />

      {detail && (
        <ServiceDetailModal
          detail={detail}
          onClose={closeDetail}
          onBookDepartment={handleBookDepartment}
        />
      )}
    </div>
  );
}

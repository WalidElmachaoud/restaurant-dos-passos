import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AdminPage } from './components/AdminPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { PortStorySection } from './components/PortStorySection';
import {
  ReservationSection,
  ReservationTab,
} from './components/ReservationSection';
import { WhatsAppFloatingButton } from './components/WhatsAppButton';
import { LanguageProvider } from './i18n/LanguageContext';
import { SeatingArea } from './types/reservation';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

function isAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || hash === '#/admin' || hash === '#admin';
}

export default function App() {
  const [view, setView] = useState<'client' | 'admin'>(() =>
    isAdminRoute() ? 'admin' : 'client'
  );
  const [reservationTab, setReservationTab] = useState<ReservationTab>('book');
  const [prefillNote, setPrefillNote] = useState<string>('');
  const [prefillSeatingArea, setPrefillSeatingArea] = useState<SeatingArea | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    const syncRoute = () => {
      setView(isAdminRoute() ? 'admin' : 'client');
    };
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const openAdminPage = () => {
    if (window.location.hash !== '#/admin') {
      window.history.pushState(null, '', '#/admin');
    }
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openClientSite = () => {
    if (window.location.pathname === '/admin') {
      window.history.pushState(null, '', '/');
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setView('client');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToReservation = (tab: ReservationTab) => {
    setReservationTab(tab);
    const el = document.getElementById('reservation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReserveWithNote = (note: string) => {
    setPrefillNote(note);
    scrollToReservation('book');
  };

  const handleSelectSpace = (space: SeatingArea) => {
    setPrefillSeatingArea(space);
    scrollToReservation('book');
  };

  const reviewsSection = GOOGLE_MAPS_API_KEY ? (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} region="MA">
      <GoogleReviewsSection apiKeyConfigured />
    </APIProvider>
  ) : (
    <GoogleReviewsSection apiKeyConfigured={false} />
  );

  return (
    <LanguageProvider>
      <ErrorBoundary>
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        {view === 'admin' ? (
          <AdminPage onBackToSite={openClientSite} />
        ) : (
          <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
            <Header
              onNavigateReserve={() => scrollToReservation('book')}
              onOpenMyBookings={() => scrollToReservation('mine')}
            />

            <main className="flex-1">
              <HeroSection onReserveClick={() => scrollToReservation('book')} />
              <MenuSection onReserveWithNote={handleReserveWithNote} />
              <PortStorySection onSelectSpace={handleSelectSpace} />
              {reviewsSection}
              <ReservationSection
                activeTab={reservationTab}
                onTabChange={setReservationTab}
                prefillNote={prefillNote}
                onClearPrefillNote={() => setPrefillNote('')}
                prefillSeatingArea={prefillSeatingArea}
              />
            </main>

            <Footer onOpenAdmin={openAdminPage} />
            <WhatsAppFloatingButton />
          </div>
        )}
      </ErrorBoundary>
    </LanguageProvider>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArtsCultureView } from './components/ArtsCultureView';
import { CaseStudiesView } from './components/CaseStudiesView';
import { Footer } from './components/Footer';
import { AppRoute, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MenuOverlay, StudioModalType } from './components/MenuOverlay';
import { ProgramsView } from './components/ProgramsView';
import { StudioModal } from './components/StudioModal';

function getActivePathSegments(): string[] {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash !== '/') {
    return hash.split('/').filter(Boolean);
  }
  const pathname = window.location.pathname;
  if (pathname && pathname !== '/') {
    return pathname.split('/').filter(Boolean);
  }
  return [];
}

function parseInitialModalFromUrl(): StudioModalType {
  const parts = getActivePathSegments();
  if (parts[0] === 'brand') return 'brand';
  if (parts[0] === 'privacy') return 'privacy';
  if (parts[0] === 'terms') return 'terms';
  if (parts[0] === 'audit') return 'audit';
  if (parts[0] === 'careers') return 'careers';
  if (parts[0] === 'contact' || parts[0] === 'inquiry') return 'inquiry';
  return null;
}

function parseRouteFromUrl(): AppRoute {
  const parts = getActivePathSegments();
  if (parts[0] === 'programs' || parts[0] === 'capabilities') {
    return { page: 'programs', slug: parts[1] };
  }
  if (parts[0] === 'case-studies' || parts[0] === 'cases') {
    return { page: 'case-studies', slug: parts[1] };
  }
  if (parts[0] === 'arts-culture' || parts[0] === 'story' || parts[0] === 'insights') {
    return { page: 'arts-culture', slug: parts[1] };
  }
  return { page: 'home' };
}

function serializeHashRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'programs':
      return route.slug ? `#/programs/${route.slug}` : '#/programs';
    case 'case-studies':
      return route.slug ? `#/case-studies/${route.slug}` : '#/case-studies';
    case 'arts-culture':
      return route.slug ? `#/story/${route.slug}` : '#/arts-culture';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromUrl());
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<StudioModalType>(() => parseInitialModalFromUrl());
  const [inquiryProgramSlug, setInquiryProgramSlug] = useState<string | undefined>(undefined);

  useEffect(() => {
    const syncFromUrl = () => {
      const nextModal = parseInitialModalFromUrl();
      setRoute(parseRouteFromUrl());
      setActiveModal(nextModal);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const navigate = (next: AppRoute) => {
    setMenuOpen(false);
    setActiveModal(null);
    setRoute(next);
    const targetHash = serializeHashRoute(next);
    if (window.location.pathname !== '/') {
      window.history.replaceState(null, '', `/${targetHash}`);
    } else {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openModal = (modal: StudioModalType) => {
    setMenuOpen(false);
    setActiveModal(modal);
    if (modal === 'brand' || modal === 'privacy' || modal === 'terms' || modal === 'audit') {
      window.location.hash = `#/${modal}`;
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    const modalHash = parseInitialModalFromUrl();
    if (modalHash) {
      const fallback = serializeHashRoute(route);
      if (window.location.pathname !== '/') {
        window.history.replaceState(null, '', `/${fallback}`);
      } else {
        window.location.hash = fallback;
      }
    }
  };

  const openInquiry = (programSlug?: string) => {
    setMenuOpen(false);
    setInquiryProgramSlug(programSlug);
    setActiveModal('inquiry');
  };

  const darkHeader = route.page === 'case-studies';
  const routeKey = `${route.page}-${'slug' in route && route.slug ? route.slug : 'index'}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f8f7] text-[#140700]">
      <Header
        route={route}
        darkSurface={darkHeader}
        menuOpen={menuOpen}
        onNavigate={navigate}
        onOpenMenu={() => {
          setActiveModal(null);
          setMenuOpen((prev) => !prev);
        }}
        onOpenInquiry={() => openInquiry()}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0.7, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.7, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {route.page === 'home' && (
              <HomeView onNavigate={navigate} onOpenInquiry={openInquiry} />
            )}
            {route.page === 'programs' && (
              <ProgramsView
                selectedSlug={route.slug}
                onNavigate={navigate}
                onOpenInquiry={openInquiry}
              />
            )}
            {route.page === 'case-studies' && (
              <CaseStudiesView
                selectedSlug={route.slug}
                onNavigate={navigate}
                onOpenInquiry={() => openInquiry()}
              />
            )}
            {route.page === 'arts-culture' && (
              <ArtsCultureView selectedSlug={route.slug} onNavigate={navigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} onOpenModal={openModal} />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
        onOpenModal={openModal}
      />

      <StudioModal
        modal={activeModal}
        initialProgramSlug={inquiryProgramSlug}
        onClose={closeModal}
      />
    </div>
  );
}

import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { AppRoute, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import type { StudioModalType } from './components/MenuOverlay';

const ArtsCultureView = lazy(() =>
  import('./components/ArtsCultureView').then((m) => ({ default: m.ArtsCultureView }))
);
const CaseStudiesView = lazy(() =>
  import('./components/CaseStudiesView').then((m) => ({ default: m.CaseStudiesView }))
);
const MenuOverlay = lazy(() =>
  import('./components/MenuOverlay').then((m) => ({ default: m.MenuOverlay }))
);
const ProgramsView = lazy(() =>
  import('./components/ProgramsView').then((m) => ({ default: m.ProgramsView }))
);
const StudioModal = lazy(() =>
  import('./components/StudioModal').then((m) => ({ default: m.StudioModal }))
);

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
  if (parts[0] === 'careers' || parts[0] === 'about') return 'brand';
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

export function serializePathRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'programs':
      return route.slug ? `/programs/${route.slug}` : '/programs';
    case 'case-studies':
      return route.slug ? `/case-studies/${route.slug}` : '/case-studies';
    case 'arts-culture':
      return route.slug ? `/story/${route.slug}` : '/arts-culture';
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
    const targetPath = serializePathRoute(next);
    window.history.pushState(null, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openModal = (modal: StudioModalType) => {
    setMenuOpen(false);
    setActiveModal(modal);
    if (modal === 'brand' || modal === 'privacy' || modal === 'terms' || modal === 'audit') {
      window.history.pushState(null, '', `/${modal}`);
    } else if (modal === 'inquiry') {
      window.history.pushState(null, '', '/contact');
    } else if (modal === 'careers') {
      window.history.pushState(null, '', '/about');
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    const currentModalFromUrl = parseInitialModalFromUrl();
    if (currentModalFromUrl) {
      window.history.replaceState(null, '', serializePathRoute(route));
    }
  };

  const openInquiry = (programSlug?: string) => {
    setMenuOpen(false);
    setInquiryProgramSlug(programSlug);
    openModal('inquiry');
  };

  const darkHeader = route.page === 'case-studies';
  const routeKey = `${route.page}-${'slug' in route && route.slug ? route.slug : 'index'}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f8f7] text-[#140700]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#140700] focus:text-white focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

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

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0.7, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.7, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<div className="min-h-[65vh]" aria-hidden="true" />}>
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
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} onOpenModal={openModal} />

      <Suspense fallback={null}>
        {menuOpen && (
          <MenuOverlay
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            onNavigate={navigate}
            onOpenModal={openModal}
          />
        )}
        {activeModal && (
          <StudioModal
            modal={activeModal}
            initialProgramSlug={inquiryProgramSlug}
            onClose={closeModal}
          />
        )}
      </Suspense>
    </div>
  );
}

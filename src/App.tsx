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

function parseInitialModalFromHash(): StudioModalType {
  const hash = window.location.hash.replace(/^#/, '');
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'brand') return 'brand';
  if (parts[0] === 'privacy') return 'privacy';
  if (parts[0] === 'terms') return 'terms';
  return null;
}

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'programs') {
    return { page: 'programs', slug: parts[1] };
  }
  if (parts[0] === 'case-studies') {
    return { page: 'case-studies', slug: parts[1] };
  }
  if (parts[0] === 'arts-culture' || parts[0] === 'story') {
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
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<StudioModalType>(() => parseInitialModalFromHash());
  const [inquiryProgramSlug, setInquiryProgramSlug] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      const modalFromHash = parseInitialModalFromHash();
      if (modalFromHash) {
        setActiveModal(modalFromHash);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: AppRoute) => {
    setRoute(next);
    window.location.hash = serializeHashRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openModal = (modal: StudioModalType) => {
    setActiveModal(modal);
    if (modal === 'brand' || modal === 'privacy' || modal === 'terms') {
      window.location.hash = `#/${modal}`;
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    const modalHash = parseInitialModalFromHash();
    if (modalHash) {
      window.location.hash = serializeHashRoute(route);
    }
  };

  const openInquiry = (programSlug?: string) => {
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
        onOpenMenu={() => setMenuOpen(true)}
        onOpenInquiry={() => openInquiry()}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0.55, y: 36, clipPath: 'inset(10% 0% 0% 0% round 24px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
            exit={{ opacity: 0.4, scale: 0.96, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            transition={{ duration: 0.52, ease: [0.19, 1, 0.22, 1] }}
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

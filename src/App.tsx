import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CookieBanner } from './components/CookieBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { AppRoute, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import type { StudioModalType } from './components/MenuOverlay';
import {
  COOKIE_CONSENT_STORAGE_KEY,
  CookieConsentDecision,
  createCookieConsentRecord,
  getDocumentMetaForState,
  parseCookieConsentRecord,
  parseUrlState,
  serializePathRoute,
} from './utils/studioLogic';

const ArtsCultureView = lazy(() =>
  import('./components/ArtsCultureView').then((m) => ({ default: m.ArtsCultureView }))
);
const CaseStudiesView = lazy(() =>
  import('./components/CaseStudiesView').then((m) => ({ default: m.CaseStudiesView }))
);
const LegalComplianceView = lazy(() =>
  import('./components/LegalComplianceView').then((m) => ({ default: m.LegalComplianceView }))
);
const MenuOverlay = lazy(() =>
  import('./components/MenuOverlay').then((m) => ({ default: m.MenuOverlay }))
);
const NotFoundView = lazy(() =>
  import('./components/NotFoundView').then((m) => ({ default: m.NotFoundView }))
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

function readStoredCookieConsent(): CookieConsentDecision | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    return parseCookieConsentRecord(raw)?.decision ?? null;
  } catch {
    return null;
  }
}

export default function App() {
  const initialState = parseUrlState(getActivePathSegments());

  const [route, setRoute] = useState<AppRoute>(initialState.route);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<StudioModalType>(initialState.modal);
  const [inquiryProgramSlug, setInquiryProgramSlug] = useState<string | undefined>(undefined);
  const [cookieDecision, setCookieDecision] = useState<CookieConsentDecision | null>(() =>
    readStoredCookieConsent()
  );
  const [cookieBannerDismissed, setCookieBannerDismissed] = useState<boolean>(
    () => readStoredCookieConsent() !== null
  );

  useEffect(() => {
    const syncFromUrl = () => {
      const next = parseUrlState(getActivePathSegments());
      setRoute(next.route);
      setActiveModal(next.modal);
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

  // Keep <title>, meta description, and canonical tag synced with active SPA view
  useEffect(() => {
    const meta = getDocumentMetaForState(route, activeModal);
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://studio.tangison.com${meta.canonicalPath}`);
    }
  }, [route, activeModal]);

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
    if (modal === 'privacy' || modal === 'terms' || modal === 'cookies' || modal === 'refund-policy') {
      navigate({ page: 'legal', slug: modal });
      return;
    }
    setActiveModal(modal);
    if (modal === 'brand' || modal === 'audit') {
      window.history.pushState(null, '', `/${modal}`);
    } else if (modal === 'inquiry') {
      window.history.pushState(null, '', '/contact');
    } else if (modal === 'careers') {
      window.history.pushState(null, '', '/careers');
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    const parsed = parseUrlState(getActivePathSegments());
    if (parsed.modal) {
      window.history.replaceState(null, '', serializePathRoute(route));
    }
  };

  const openInquiry = (programSlug?: string) => {
    setMenuOpen(false);
    setInquiryProgramSlug(programSlug);
    openModal('inquiry');
  };

  const handleCookieDecision = (decision: CookieConsentDecision) => {
    setCookieDecision(decision);
    setCookieBannerDismissed(true);
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        createCookieConsentRecord(decision)
      );
    } catch {
      // Storage unavailable (private browsing); in-memory state still honors choice
    }
  };

  const darkHeader = route.page === 'case-studies';
  const routeKey = `${route.page}-${'slug' in route && route.slug ? route.slug : 'index'}`;

  return (
    <ErrorBoundary>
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
                {route.page === 'legal' && (
                  <LegalComplianceView
                    activePolicy={route.slug}
                    cookieDecision={cookieDecision}
                    onNavigate={navigate}
                    onOpenInquiry={() => openInquiry()}
                    onUpdateCookieDecision={handleCookieDecision}
                  />
                )}
                {route.page === 'not-found' && (
                  <NotFoundView
                    attemptedPath={route.attemptedPath}
                    onNavigate={navigate}
                    onOpenInquiry={() => openInquiry()}
                  />
                )}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigate}
          onOpenModal={openModal}
          onOpenCookieSettings={() => setCookieBannerDismissed(false)}
        />

        <CookieBanner
          visible={!cookieBannerDismissed}
          onDecision={handleCookieDecision}
          onNavigate={navigate}
        />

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
              onNavigate={navigate}
            />
          )}
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}

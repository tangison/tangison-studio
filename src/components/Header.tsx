import React, { useEffect, useState } from 'react';

export type LegalPolicySlug = 'privacy' | 'terms' | 'cookies' | 'refund-policy';

export type AppRoute =
  | { page: 'home' }
  | { page: 'programs'; slug?: string }
  | { page: 'case-studies'; slug?: string }
  | { page: 'arts-culture'; slug?: string }
  | { page: 'legal'; slug: LegalPolicySlug }
  | { page: 'not-found'; attemptedPath?: string };

interface HeaderProps {
  route: AppRoute;
  darkSurface: boolean;
  menuOpen: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenMenu: () => void;
  onOpenInquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  darkSurface,
  menuOpen,
  onNavigate,
  onOpenMenu,
  onOpenInquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [inDarkSection, setInDarkSection] = useState(false);

  const routeSlug = 'slug' in route ? route.slug : undefined;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const darkEl = document.querySelector('[data-surface="dark-band"]');
      if (darkEl) {
        const rect = darkEl.getBoundingClientRect();
        setInDarkSection(rect.top <= 74 && rect.bottom > 74);
      } else {
        setInDarkSection(false);
      }
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [route.page, routeSlug]);

  const isDark = darkSurface || inDarkSection;
  const textColor = isDark ? 'text-[#f8f8f7]' : 'text-[#140700]';
  const mutedColor = isDark
    ? 'text-[#f8f8f7]/80 hover:text-[#f8f8f7]'
    : 'text-[#5e5855] hover:text-[#140700]';

  const surfaceClass = isDark
    ? scrolled
      ? 'bg-[#140700]/94 backdrop-blur-md border-b border-white/12'
      : 'bg-[#140700]/82 backdrop-blur-sm border-b border-transparent'
    : scrolled
    ? 'bg-[#f8f8f7]/95 backdrop-blur-md border-b border-[#eaeaea]'
    : 'bg-transparent border-b border-transparent';

  const isActive = (page: AppRoute['page']) => route.page === page;

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap shrink-0 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[1.5px] after:w-full after:origin-left ${
      isDark ? 'after:bg-[#f8f8f7]' : 'after:bg-[#140700]'
    } after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.22,1,0.36,1)] ${
      active
        ? `${textColor} after:scale-x-100`
        : `${mutedColor} after:scale-x-0 hover:after:scale-x-100`
    }`;

  return (
    <header
      aria-hidden={menuOpen || undefined}
      style={{
        transition:
          'background-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`fixed top-0 left-0 right-0 z-40 w-full ${surfaceClass}`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 h-16 md:h-[74px] flex items-center justify-between gap-4 sm:gap-6">
        <a
          href="/"
          aria-label="The Tangison Studio home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'home' });
          }}
          className={`inline-flex items-center gap-2 text-[15px] sm:text-base font-semibold tracking-[-0.025em] whitespace-nowrap shrink-0 py-1 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${textColor}`}
        >
          <span>The Tangison Studio</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-9 collins-nav-dim">
          <a
            href="/case-studies"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'case-studies' });
            }}
            className={navLinkClass(isActive('case-studies'))}
          >
            Our Work
          </a>
          <a
            href="/programs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'programs' });
            }}
            className={navLinkClass(isActive('programs'))}
          >
            Capabilities
          </a>
          <a
            href="/arts-culture"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'arts-culture' });
            }}
            className={navLinkClass(isActive('arts-culture'))}
          >
            Insights
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onOpenInquiry();
            }}
            className={`${navLinkClass(false)} cursor-pointer`}
          >
            Work with us
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-dialog"
            onClick={onOpenMenu}
            className={`group collins-btn inline-flex items-center gap-3 px-4 py-2 min-h-[40px] rounded-full text-[13px] font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-white/12 text-[#f8f8f7] hover:bg-white hover:text-[#140700]'
                : 'bg-[#140700]/[0.06] text-[#140700] hover:bg-[#140700] hover:text-[#f8f8f7]'
            }`}
          >
            <span>Menu</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 18 10"
              className="w-[18px] h-[10px] overflow-visible"
              fill="currentColor"
            >
              <rect
                x="0"
                y="1"
                width="18"
                height="1.5"
                rx="0.75"
                style={{
                  transformOrigin: '9px 5px',
                  transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: menuOpen ? 'translateY(3.25px) rotate(45deg)' : 'none',
                }}
              />
              <rect
                x="0"
                y="7.5"
                width="18"
                height="1.5"
                rx="0.75"
                style={{
                  transformOrigin: '9px 5px',
                  transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                  transform: menuOpen ? 'translateY(-3.25px) rotate(-45deg)' : 'none',
                }}
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

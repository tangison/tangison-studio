import React, { useEffect, useRef, useState } from 'react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'programs'; slug?: string }
  | { page: 'case-studies'; slug?: string }
  | { page: 'arts-culture'; slug?: string };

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
  const [hidden, setHidden] = useState(false);
  const [inDarkSection, setInDarkSection] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const darkEl = document.querySelector('[data-surface="dark-band"]');
      if (darkEl) {
        const rect = darkEl.getBoundingClientRect();
        setInDarkSection(rect.top <= 74);
      } else {
        setInDarkSection(false);
      }

      if (y > 160 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 4 || y <= 160) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route.page]);

  const isDark = darkSurface || inDarkSection;
  const textColor = isDark ? 'text-[#f8f8f7]' : 'text-[#140700]';
  const mutedColor = isDark
    ? 'text-[#f8f8f7]/75 hover:text-[#f8f8f7]'
    : 'text-[#5e5855] hover:text-[#140700]';

  const surfaceClass = isDark
    ? scrolled
      ? 'bg-[#140700]/90 backdrop-blur-md border-b border-white/10'
      : 'bg-[#140700]/80 backdrop-blur-sm border-b border-transparent'
    : scrolled
    ? 'bg-[#f8f8f7]/92 backdrop-blur-md border-b border-[#eaeaea]'
    : 'bg-[#f8f8f7]/80 backdrop-blur-sm border-b border-transparent';

  const isActive = (page: AppRoute['page']) => route.page === page;

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap shrink-0 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 ease-[cubic-bezier(0.215,0.61,0.355,1)] after:content-[''] after:absolute after:left-0 after:bottom-0.5 after:h-[1.5px] after:w-full after:origin-left ${
      isDark ? 'after:bg-[#f8f8f7]' : 'after:bg-[#140700]'
    } after:transition-transform after:duration-400 after:ease-[cubic-bezier(0.19,1,0.22,1)] ${
      active
        ? `${textColor} after:scale-x-100`
        : `${mutedColor} after:scale-x-0 hover:after:scale-x-100`
    }`;

  return (
    <header
      style={{
        transform: hidden && !menuOpen ? 'translateY(-100%)' : 'translateY(0)',
        transition:
          'transform 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), background-color 0.5s cubic-bezier(0.215, 0.61, 0.355, 1), border-color 0.5s cubic-bezier(0.215, 0.61, 0.355, 1)',
      }}
      className={`fixed top-0 left-0 right-0 z-40 w-full ${surfaceClass}`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 md:h-[74px] flex items-center justify-between gap-8">
        <a
          href="#/"
          aria-label="The Tangison Studio home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'home' });
          }}
          className={`inline-flex items-center gap-2 text-[14px] font-semibold tracking-[-0.02em] whitespace-nowrap shrink-0 py-1 transition-opacity duration-300 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${textColor}`}
        >
          <span>The Tangison Studio</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#0d9488]" />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-9 collins-nav-dim">
          <a
            href="#/case-studies"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'case-studies' });
            }}
            className={navLinkClass(isActive('case-studies'))}
          >
            Our Work
          </a>
          <a
            href="#/programs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'programs' });
            }}
            className={navLinkClass(isActive('programs'))}
          >
            Capabilities
          </a>
          <a
            href="#/arts-culture"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'arts-culture' });
            }}
            className={navLinkClass(isActive('arts-culture'))}
          >
            Insights
          </a>
          <button
            type="button"
            onClick={onOpenInquiry}
            className={`${navLinkClass(false)} cursor-pointer`}
          >
            Work with us
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={onOpenMenu}
            className={`group collins-btn inline-flex items-center gap-3 px-4 py-2 min-h-[40px] rounded-full text-[13px] font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-white/10 text-[#f8f8f7] hover:bg-white hover:text-[#140700]'
                : 'bg-[#140700]/[0.05] text-[#140700] hover:bg-[#140700] hover:text-[#f8f8f7]'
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
                  transition: 'transform 0.45s cubic-bezier(0.645, 0.045, 0.355, 1)',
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
                  transition: 'transform 0.45s cubic-bezier(0.645, 0.045, 0.355, 1)',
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

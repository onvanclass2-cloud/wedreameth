import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  NavView,
  NewsEventSubmenu,
  ServiceTrack,
  VolunteeringSubmenu,
} from '../types/navigation';

type SubmenuKey = 'services' | 'news-events' | 'volunteering-internships' | 'contact-us';

interface NavbarProps {
  activeView: NavView;
  activeSubmenuId: string | null;
  onNavigate: (view: NavView, submenuId?: string | null) => void;
}

interface SubmenuItem {
  id: string;
  view: NavView;
  label: string;
}

const NAV_LINKS: {
  view: NavView;
  href: string;
  label: string;
  submenuKey?: SubmenuKey;
  isButton?: boolean;
}[] = [
  { view: 'home', href: '#top', label: 'Home' },
  { view: 'about-us', href: '#about-us', label: 'About Us' },
  { view: 'services', href: '#services', label: 'Services', submenuKey: 'services' },
  { view: 'news-events', href: '#news-events', label: 'News & Events', submenuKey: 'news-events' },
  {
    view: 'volunteering-internships',
    href: '#volunteering-internships',
    label: 'Volunteering & Internships',
    submenuKey: 'volunteering-internships',
  },
  {
    view: 'looking-for-employer',
    href: '#looking-for-employer',
    label: 'Looking for Employer',
  },
  { view: 'contact-us', href: '#contact-us', label: 'Contact Us', submenuKey: 'contact-us' },
  { view: 'sign-up', href: '#sign-up', label: 'Sign Up', isButton: true },
];

const SERVICES_SUBMENU: { id: ServiceTrack; view: NavView; label: string }[] = [
  {
    id: 'hr-consultancy',
    view: 'services',
    label: 'HR & Consultancy',
  },
  {
    id: 'event-management',
    view: 'services',
    label: 'Event Management',
  },
  {
    id: 'wedream-youth-schools',
    view: 'services',
    label: 'WeDream Youth & Schools',
  },
];

const NEWS_EVENTS_SUBMENU: { id: NewsEventSubmenu; view: NavView; label: string }[] = [
  { id: 'current-affairs', view: 'news-events', label: 'Current Affairs' },
  { id: 'business-relations', view: 'news-events', label: 'Business Relations' },
  { id: 'conference', view: 'news-events', label: 'Conference' },
  { id: 'training', view: 'news-events', label: 'Training' },
];

const VOLUNTEERING_SUBMENU: { id: VolunteeringSubmenu; view: NavView; label: string }[] = [
  { id: 'apply-now', view: 'volunteering-internships', label: 'Apply Now' },
];

const CONTACT_SUBMENU: SubmenuItem[] = [
  { id: 'contact-us', view: 'contact-us', label: 'Contact Us' },
  { id: 'site-map', view: 'site-map', label: 'Site Map' },
];

const SUBMENUS: Record<SubmenuKey, SubmenuItem[]> = {
  services: SERVICES_SUBMENU,
  'news-events': NEWS_EVENTS_SUBMENU,
  'volunteering-internships': VOLUNTEERING_SUBMENU,
  'contact-us': CONTACT_SUBMENU,
};

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V13h2.7v8h3.2z" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    href: 'https://t.me',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M21.4 4.6a1.1 1.1 0 0 0-1.1-.2L3.2 11a1 1 0 0 0 .1 1.9l4.3 1.4 1.7 5.2a.9.9 0 0 0 1.5.3l2.4-2.3 4.6 3.4a1 1 0 0 0 1.6-.6l2.4-14.6a1.1 1.1 0 0 0-.4-1.1zM9.2 13.7l8.2-5.1-6.4 6.2-.3 2.9-1.5-4z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M22 5.9a8.2 8.2 0 0 1-2.4.7 4.1 4.1 0 0 0 1.8-2.3 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.7 11.7 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.3 8.3 0 0 1 2 18.4a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5A8.4 8.4 0 0 0 22 5.9z" />
      </svg>
    ),
  },
  {
    name: 'Google+',
    href: 'https://plus.google.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M8.5 11v2.6h4.2c-.2 1.1-1.3 3.2-4.2 3.2-2.5 0-4.6-2.1-4.6-4.8s2.1-4.8 4.6-4.8c1.4 0 2.4.6 3 1.2l2-2A7.3 7.3 0 0 0 8.5 4.5C4.4 4.5 1 7.9 1 12s3.4 7.5 7.5 7.5c4.3 0 7.2-3 7.2-7.3 0-.5-.1-.9-.1-1.2H8.5zm12.2 0v-2.2h-1.8V11h-2.2v1.8h2.2V15h1.8v-2.2H23V11h-2.3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M16.6 5.8A4.8 4.8 0 0 1 15.2 2h-3.1v13.2a2.9 2.9 0 1 1-2-2.8V9.2a6 6 0 1 0 5.1 5.9V8.4a7.8 7.8 0 0 0 4.6 1.5V6.8a4.7 4.7 0 0 1-3.2-1z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
];

export function Navbar({
  activeView,
  activeSubmenuId,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<SubmenuKey | null>(null);
  const [openMobileMenus, setOpenMobileMenus] = useState<Record<SubmenuKey, boolean>>({
    services: true,
    'news-events': true,
    'volunteering-internships': true,
    'contact-us': true,
  });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDesktopMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDesktopMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isNavItemActive = (view: NavView) => {
    if (view === 'contact-us' && activeView === 'site-map') return true;
    return activeView === view;
  };

  const handleTopSelect = (view: NavView, isMobile = false) => {
    setOpenDesktopMenu(null);
    if (isMobile) setMobileOpen(false);
    onNavigate(view, null);
  };

  const handleSubmenuSelect = (item: SubmenuItem, isMobile = false) => {
    setOpenDesktopMenu(null);
    if (isMobile) setMobileOpen(false);
    onNavigate(item.view, item.id);
  };

  const toggleMobileSubmenu = (key: SubmenuKey) => {
    setOpenMobileMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <>
      {/* Social Media Utility Bar above Main Menu */}
      <div className="bg-[linear-gradient(90deg,#0C1D3E_0%,#0C1D3E_65%,#49101E_65%,#49101E_100%)] border-b border-white/15 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#E2B75B] font-medium">
            <span>Addis Ababa</span>
            <span aria-hidden="true">·</span>
            <span>Arat Killo</span>
            <span aria-hidden="true">·</span>
            <a
              href="tel:+251954353624"
              className="font-mono tabular-nums text-white/90 hover:text-[#E2B75B] transition-colors whitespace-nowrap"
            >
              +251954353624
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:info@wedreameth.com"
              className="font-mono text-white/90 hover:text-[#E2B75B] transition-colors whitespace-nowrap"
            >
              info@wedreameth.com
            </a>
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-1.5 w-full sm:w-auto">
            <span className="text-xs font-medium text-[#E2B75B] whitespace-nowrap shrink-0 mr-1">
              Follow Us:
            </span>
            <nav aria-label="Social media links" className="flex items-center gap-0.5 sm:gap-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-md text-white/85 hover:text-[#E2B75B] hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B]"
                >
                  {social.icon}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-[linear-gradient(90deg,#10254D_0%,#10254D_65%,#5B1626_65%,#5B1626_100%)] border-b border-[#0A1833]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 h-16 flex items-center justify-between gap-3 xl:gap-5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleTopSelect('home');
            }}
            className="text-base xl:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B75B] rounded-sm"
          >
            <span className="text-white">We</span>
            <span className="text-[#E2B75B]">Dream</span>{' '}
            <span className="text-white">Consultancy</span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-2 xl:gap-3 2xl:gap-4 text-xs xl:text-[13px] 2xl:text-sm font-medium text-white/90"
          >
            {NAV_LINKS.map((link) => {
              const isLinkActive = isNavItemActive(link.view);

              if (link.submenuKey) {
                const submenuKey = link.submenuKey;
                const items = SUBMENUS[submenuKey];
                const isOpen = openDesktopMenu === submenuKey;
                return (
                  <div
                    key={link.view}
                    onMouseEnter={() => setOpenDesktopMenu(submenuKey)}
                    onMouseLeave={() =>
                      setOpenDesktopMenu((prev) => (prev === submenuKey ? null : prev))
                    }
                    className="relative flex items-center"
                  >
                    <a
                      href={link.href}
                      aria-current={isLinkActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleTopSelect(link.view);
                      }}
                      className={`py-1 border-b transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B75B] ${
                        isLinkActive
                          ? 'text-[#E2B75B] border-[#E2B75B]'
                          : 'border-transparent hover:border-[#E2B75B] hover:text-[#E2B75B]'
                      }`}
                    >
                      {link.label}
                    </a>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      aria-label={`Toggle ${link.label} submenu`}
                      onClick={() =>
                        setOpenDesktopMenu((prev) => (prev === submenuKey ? null : submenuKey))
                      }
                      className={`ml-1 p-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B] rounded-xs ${
                        isLinkActive ? 'text-[#E2B75B]' : 'text-white/80 hover:text-[#E2B75B]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#E2B75B]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={`${link.label} submenu`}
                        className={`absolute top-full pt-2 z-50 ${
                          submenuKey === 'contact-us' ? 'right-0' : 'left-0'
                        }`}
                      >
                        <div className="min-w-48 bg-[#10254D] border border-white/15 rounded-md shadow-lg py-1.5">
                          {items.map((sub) => {
                            const isSubActive = activeSubmenuId === sub.id;
                            return (
                              <a
                                key={sub.id}
                                role="menuitem"
                                href={`#${sub.id}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleSubmenuSelect(sub);
                                }}
                                className={`block px-4 py-2 text-sm transition-colors whitespace-nowrap ${
                                  isSubActive
                                    ? 'text-[#E2B75B] bg-[#5B1626] font-semibold'
                                    : 'text-white/90 hover:text-[#E2B75B] hover:bg-[#5B1626]'
                                }`}
                              >
                                {sub.label}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (link.isButton) {
                return (
                  <button
                    key={link.view}
                    type="button"
                    aria-current={isLinkActive ? 'page' : undefined}
                    onClick={() => handleTopSelect(link.view)}
                    className={`px-3 py-1.5 rounded-md border text-xs xl:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B75B] ${
                      isLinkActive
                        ? 'bg-[#E2B75B] text-[#10254D] border-[#E2B75B]'
                        : 'bg-white/10 text-white border-[#E2B75B]/70 hover:bg-[#E2B75B] hover:text-[#10254D] hover:border-[#E2B75B]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              }

              return (
                <a
                  key={link.view}
                  href={link.href}
                  aria-current={isLinkActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleTopSelect(link.view);
                  }}
                  className={`py-1 border-b transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B75B] ${
                    isLinkActive
                      ? 'text-[#E2B75B] border-[#E2B75B]'
                      : 'border-transparent hover:border-[#E2B75B] hover:text-[#E2B75B]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center shrink-0">
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#E2B75B] rounded-md hover:bg-[#5B1626] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[linear-gradient(180deg,#10254D_0%,#10254D_65%,#5B1626_65%,#5B1626_100%)] border-b border-[#0A1833] px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => {
              const isLinkActive = isNavItemActive(link.view);

              if (link.submenuKey) {
                const submenuKey = link.submenuKey;
                const items = SUBMENUS[submenuKey];
                const isMobileSubOpen = openMobileMenus[submenuKey];
                return (
                  <div key={link.view} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleTopSelect(link.view, true)}
                        className={`flex-1 text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                          isLinkActive
                            ? 'text-[#E2B75B] bg-[#5B1626]/70 font-semibold'
                            : 'text-white/90 hover:text-[#E2B75B] hover:bg-[#5B1626]'
                        }`}
                      >
                        {link.label}
                      </button>
                      <button
                        type="button"
                        aria-expanded={isMobileSubOpen}
                        aria-label={`Toggle ${link.label} submenu`}
                        onClick={() => toggleMobileSubmenu(submenuKey)}
                        className={`p-2.5 rounded-md cursor-pointer ${
                          isLinkActive ? 'text-[#E2B75B]' : 'text-white/80 hover:text-[#E2B75B]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-150 ${
                            isMobileSubOpen ? 'rotate-180 text-[#E2B75B]' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {isMobileSubOpen && (
                      <div className="pl-5 space-y-1 border-l border-white/15 ml-3">
                        {items.map((sub) => {
                          const isSubActive = activeSubmenuId === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => handleSubmenuSelect(sub, true)}
                              className={`block w-full text-left px-3 py-2 text-xs rounded-md transition-colors cursor-pointer ${
                                isSubActive
                                  ? 'text-[#E2B75B] bg-[#5B1626] font-semibold'
                                  : 'font-medium text-white/80 hover:text-[#E2B75B] hover:bg-[#5B1626]'
                              }`}
                            >
                              {sub.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              if (link.isButton) {
                return (
                  <button
                    key={link.view}
                    type="button"
                    onClick={() => handleTopSelect(link.view, true)}
                    className={`block w-full text-center px-3 py-2.5 text-sm font-semibold rounded-md border transition-colors cursor-pointer ${
                      isLinkActive
                        ? 'bg-[#E2B75B] text-[#10254D] border-[#E2B75B]'
                        : 'bg-white/10 text-white border-[#E2B75B]/70 hover:bg-[#E2B75B] hover:text-[#10254D]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              }

              return (
                <button
                  key={link.view}
                  type="button"
                  onClick={() => handleTopSelect(link.view, true)}
                  className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    isLinkActive
                      ? 'text-[#E2B75B] bg-[#5B1626]/70 font-semibold'
                      : 'text-white/90 hover:text-[#E2B75B] hover:bg-[#5B1626]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
}

import { useState } from 'react';
import { ScreenId } from '../types';

interface NavbarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  unreadCount: number;
}

const PRIMARY_NAV: { id: ScreenId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'consultation', label: 'Consultation' },
  { id: 'payment', label: 'Billing' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'reviews', label: 'Reviews' },
];

const SECONDARY_NAV: { id: ScreenId; label: string }[] = [
  { id: 'emergency', label: 'Emergency Info' },
  { id: 'doctor-registration', label: 'Doctor Registration' },
  { id: 'about', label: 'About & Contact' },
  { id: 'help', label: 'Help & FAQ' },
];

export function Navbar({ activeScreen, onNavigate, unreadCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (id: ScreenId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant/60">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md"
        >
          <div className="w-10 h-10 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary shadow-sm shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              medical_services
            </span>
          </div>
          <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap shrink-0">
            MediConnect
          </span>
        </button>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-label-md font-label"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  isActive
                    ? 'border-light-primary text-light-primary'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface hover:border-light-outline-variant'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className="ml-1.5 font-mono text-label-sm text-light-secondary tabular-nums">
                    ({unreadCount})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('emergency')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors ${
              activeScreen === 'emergency'
                ? 'bg-light-error text-light-on-error'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              emergency
            </span>
            <span>Emergency Care</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant/60 bg-light-surface-container-lowest px-6 py-4 flex flex-col gap-2">
          {[...PRIMARY_NAV, ...SECONDARY_NAV].map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-md font-label text-label-md flex items-center justify-between ${
                  isActive
                    ? 'bg-light-surface-variant text-light-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                    {unreadCount} unread
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

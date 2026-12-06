import { ScreenId } from '../types';

interface FooterProps {
  onNavigate: (screen: ScreenId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (id: ScreenId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-light-outline-variant/60 bg-light-surface-container-lowest mt-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-headline text-title-md text-light-on-surface">MediConnect</span>
            <span aria-hidden="true" className="text-light-outline">
              ·
            </span>
            <span className="font-body text-body-sm text-light-secondary">
              Your Health, Our Priority.
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            HIPAA-Encrypted Telehealth &amp; Care Coordination · New York, NY · (800) 555-0194
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button
            type="button"
            onClick={() => go('about')}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
          >
            About &amp; Contact
          </button>
          <button
            type="button"
            onClick={() => go('doctor-registration')}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
          >
            Doctor Registration
          </button>
          <button
            type="button"
            onClick={() => go('help')}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary whitespace-nowrap"
          >
            Help, FAQ &amp; Legal
          </button>
          <button
            type="button"
            onClick={() => go('emergency')}
            className="font-label text-label-md text-light-error hover:underline whitespace-nowrap"
          >
            Emergency Information
          </button>
        </nav>
      </div>
    </footer>
  );
}

import { ScreenId } from '../types';
import { EMERGENCY_HOSPITALS } from '../data/mediconnectData';

interface EmergencyInformationProps {
  onNavigate: (screen: ScreenId) => void;
}

export function EmergencyInformation({ onNavigate }: EmergencyInformationProps) {
  return (
    <main className="py-12">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col gap-12">
        {/* Urgent Alert Banner */}
        <section className="rounded-xl bg-light-error-container text-light-on-error-container p-8 border border-light-error/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-display-md shrink-0" aria-hidden="true">
              emergency
            </span>
            <div className="flex flex-col gap-1">
              <h1 className="font-display text-display-md-mobile md:text-headline-lg">
                Medical Emergency? Call 911 Immediately
              </h1>
              <p className="font-body text-body-md">
                If you are experiencing chest pain, difficulty breathing, severe bleeding, or sudden
                numbness, dial 911 or visit the nearest Emergency Room.
              </p>
            </div>
          </div>
          <a
            href="tel:911"
            className="px-8 py-3.5 rounded-full bg-light-error text-light-on-error font-label text-label-lg shrink-0 text-center whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            Call 911 Now
          </a>
        </section>

        {/* Emergency Hotlines */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-2">
            <span className="font-label text-label-md text-light-error">
              24/7 Emergency Dispatch
            </span>
            <h2 className="font-display text-headline-lg text-light-on-surface tabular-nums">
              911
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Ambulance, fire, and life-threatening medical emergencies.
            </p>
          </div>

          <div className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-2">
            <span className="font-label text-label-md text-light-primary">
              MediConnect 24/7 Nurse Triage
            </span>
            <h2 className="font-display text-headline-lg text-light-primary tabular-nums">
              (800) 555-0194
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Immediate guidance from a registered nurse on urgent symptoms.
            </p>
          </div>

          <div className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-2">
            <span className="font-label text-label-md text-light-secondary">
              Poison Control Center
            </span>
            <h2 className="font-display text-headline-lg text-light-secondary tabular-nums">
              (800) 222-1222
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Free, confidential expert guidance for accidental poisoning or overdoses.
            </p>
          </div>
        </section>

        {/* Nearby Hospitals & Emergency Rooms */}
        <section className="flex flex-col gap-6">
          <h2 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface">
            Nearby Emergency Hospitals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EMERGENCY_HOSPITALS.map((hosp) => (
              <article
                key={hosp.id}
                className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface">{hosp.name}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {hosp.address}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-secondary shrink-0 tabular-nums">
                    {hosp.distance}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant/40 font-body text-body-sm">
                  <span className="text-light-secondary">{hosp.hours}</span>
                  <a
                    href={`tel:${hosp.phone.replace(/\D/g, '')}`}
                    className="font-mono text-mono-sm text-light-primary hover:underline tabular-nums"
                  >
                    {hosp.phone}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Emergency Service Guidance */}
        <section className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Emergency Service Guidance: ER vs. Urgent Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-body text-body-md text-light-on-surface-variant">
            <div className="p-5 rounded-md bg-light-surface border border-light-outline-variant/50 flex flex-col gap-2">
              <h3 className="font-title text-title-md text-light-error">
                Go to the Emergency Room (or Call 911)
              </h3>
              <p>
                Chest pain, shortness of breath, sudden weakness or slurred speech, severe trauma,
                high fever in infants, or uncontrolled bleeding.
              </p>
            </div>
            <div className="p-5 rounded-md bg-light-surface border border-light-outline-variant/50 flex flex-col justify-between gap-3">
              <div>
                <h3 className="font-title text-title-md text-light-primary pb-1">
                  Book Same-Day Urgent Care / Telehealth
                </h3>
                <p>
                  Mild sprains, seasonal flu symptoms, earaches, minor cuts, skin rashes, or
                  prescription refills.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('consultation')}
                className="self-start font-label text-label-md text-light-primary hover:underline"
              >
                Open Telehealth Stage →
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

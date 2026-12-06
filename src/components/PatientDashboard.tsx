import { Appointment, Doctor, ScreenId } from '../types';
import { PATIENT_PROFILE } from '../data/mediconnectData';
import { ResilientImage } from './ResilientImage';

interface PatientDashboardProps {
  doctors: Doctor[];
  appointments: Appointment[];
  unreadNotifications: number;
  reviewCount: number;
  averageRating: string;
  onNavigate: (screen: ScreenId) => void;
  onRescheduleAppointment: (id: string) => void;
  onCancelAppointment: (id: string) => void;
  onBookSpecialist: (doctor: Doctor) => void;
}

const PORTAL_SECTIONS: {
  id: ScreenId;
  title: string;
  subtitle: string;
  icon: string;
  accentClass: string;
}[] = [
  {
    id: 'consultation',
    title: 'Online Consultation',
    subtitle: 'Join HIPAA-encrypted video stage & live doctor chat',
    icon: 'videocam',
    accentClass: 'bg-light-primary text-light-on-primary',
  },
  {
    id: 'payment',
    title: 'Payment & Receipts',
    subtitle: 'Pay via UPI, Card, or Net Banking & download HSA/FSA receipts',
    icon: 'receipt_long',
    accentClass: 'bg-light-secondary text-light-on-secondary',
  },
  {
    id: 'notifications',
    title: 'Notification Center',
    subtitle: 'Reminders, booking confirmations, reschedules & billing updates',
    icon: 'notifications',
    accentClass: 'bg-light-surface-variant text-light-primary',
  },
  {
    id: 'reviews',
    title: 'Reviews & Ratings',
    subtitle: 'Verified patient feedback & responses from Dr. Elena Rostova',
    icon: 'star',
    accentClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    id: 'emergency',
    title: 'Emergency Information',
    subtitle: '911 dispatch, 24/7 Nurse Triage, Poison Control & nearby ERs',
    icon: 'emergency',
    accentClass: 'bg-light-error-container text-light-on-error-container',
  },
  {
    id: 'doctor-registration',
    title: 'Doctor Registration',
    subtitle: 'Provider credentialing & onboarding application portal',
    icon: 'badge',
    accentClass: 'bg-light-surface-variant text-light-primary',
  },
  {
    id: 'about',
    title: 'About & Contact Us',
    subtitle: 'Our New York care network, 24/7 support line & contact form',
    icon: 'support_agent',
    accentClass: 'bg-light-surface-container text-light-on-surface',
  },
  {
    id: 'help',
    title: 'Help, FAQ & Legal',
    subtitle: 'Rescheduling guides, HIPAA privacy policy & terms of service',
    icon: 'help',
    accentClass: 'bg-light-surface-container text-light-on-surface',
  },
];

export function PatientDashboard({
  doctors,
  appointments,
  unreadNotifications,
  reviewCount,
  averageRating,
  onNavigate,
  onRescheduleAppointment,
  onCancelAppointment,
  onBookSpecialist,
}: PatientDashboardProps) {
  const nextTelehealth = appointments.find(
    (a) => a.mode === 'Telehealth' && a.status !== 'Cancelled',
  );

  return (
    <main className="py-10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col gap-12">
        {/* Hero / Next Care Session Banner */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col justify-center items-start text-left gap-6">
            <div className="flex flex-col items-start text-left gap-3 w-full">
              <div className="flex flex-wrap items-center gap-2 text-body-sm text-light-secondary">
                <span>Patient Portal</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-mono-sm">{PATIENT_PROFILE.id}</span>
                <span aria-hidden="true">·</span>
                <span>{PATIENT_PROFILE.insurancePlan}</span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-left text-balance">
                Welcome back, {PATIENT_PROFILE.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-left text-pretty leading-relaxed w-full max-w-[58ch]">
                {nextTelehealth
                  ? `Your next telehealth visit with ${nextTelehealth.doctorName} for ${nextTelehealth.reason} is scheduled for ${nextTelehealth.dateLabel}.`
                  : 'All caught up on your care plan. Explore verified specialists or review your billing receipts below.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('consultation')}
                className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  videocam
                </span>
                <span>Join Video Consultation</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('payment')}
                className="px-6 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
              >
                Pay Consultation Fee ($165.00)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 overflow-hidden flex flex-col">
            <div className="relative h-72 sm:h-80 lg:h-full min-h-[300px] flex-1">
              <ResilientImage
                src={doctors[0]?.imageUrl}
                alt={doctors[0]?.name || 'Dr. Elena Rostova, MD'}
                fallbackLabel="Dr. Elena Rostova, MD"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 pt-16 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="font-label text-label-sm text-light-secondary-container">
                  Primary Cardiologist · {averageRating} ★ ({reviewCount} reviews)
                </p>
                <h2 className="font-headline text-headline-sm">
                  {doctors[0]?.name ?? 'Dr. Elena Rostova, MD'}
                </h2>
                <p className="font-body text-body-sm text-white/85">
                  {doctors[0]?.hospital ?? 'Mount Sinai Heart Center'} · Session ID: MC-2026-8493
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Active Appointments
            </span>
            <span className="font-display text-headline-lg text-light-primary tabular-nums">
              {appointments.filter((a) => a.status !== 'Cancelled').length}
            </span>
          </div>
          <div className="rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Unread Alerts
            </span>
            <span className="font-display text-headline-lg text-light-secondary tabular-nums">
              {unreadNotifications}
            </span>
          </div>
          <div className="rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Specialist Rating
            </span>
            <span className="font-display text-headline-lg text-light-on-surface tabular-nums">
              {averageRating} / 5.0
            </span>
          </div>
          <div className="rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              24/7 Care Line
            </span>
            <span className="font-mono text-title-lg text-light-primary tabular-nums">
              (800) 555-0194
            </span>
          </div>
        </section>

        {/* MediConnect Screens Directory */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-headline-lg text-light-on-surface">
                MediConnect Care Modules
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Navigate directly to any patient, billing, clinical, or support screen.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PORTAL_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  onNavigate(sec.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 hover:border-light-primary transition-colors flex flex-col gap-4 group"
              >
                <div
                  className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${sec.accentClass}`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {sec.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                    {sec.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {sec.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* My Appointments + Verified Specialists */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest p-6 sm:p-8 border border-light-outline-variant/60 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/40 pb-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                My Appointments
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('notifications')}
                className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
              >
                View Activity Log
              </button>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant/40">
              {appointments.map((appt) => (
                <div
                  key={appt.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2 text-body-sm text-light-on-surface-variant">
                      <span className="font-mono text-mono-sm text-light-primary">#{appt.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{appt.mode}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          appt.status === 'Cancelled'
                            ? 'text-light-error font-label'
                            : 'text-light-secondary font-label'
                        }
                      >
                        {appt.status}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {appt.doctorName} — {appt.specialty}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {appt.reason} · {appt.dateLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {appt.status !== 'Cancelled' && (
                      <>
                        {appt.mode === 'Telehealth' && (
                          <button
                            type="button"
                            onClick={() => onNavigate('consultation')}
                            className="px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
                          >
                            Join Call
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onRescheduleAppointment(appt.id)}
                          className="px-3.5 py-2 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low whitespace-nowrap"
                        >
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => onCancelAppointment(appt.id)}
                          className="px-3.5 py-2 rounded-full border border-light-error/30 text-light-error font-label text-label-sm hover:bg-light-error-container/40 whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest p-6 sm:p-8 border border-light-outline-variant/60 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/40 pb-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Verified Specialists
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('doctor-registration')}
                className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
              >
                + Register Doctor
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-md bg-light-surface border border-light-outline-variant/50 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">{doc.name}</h3>
                      <p className="font-body text-body-sm text-light-secondary">
                        {doc.specialty} · {doc.hospital}
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
                      ${doc.fee}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/40">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Next: {doc.nextAvailable}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('reviews')}
                        className="font-label text-label-sm text-light-secondary hover:underline"
                      >
                        {doc.rating.toFixed(1)} ★ Reviews
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookSpecialist(doc)}
                        className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
                      >
                        Book Visit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

import { FormEvent, useState } from 'react';
import { Doctor, ScreenId } from '../types';

interface DoctorRegistrationProps {
  onRegisterDoctor: (doctor: Omit<Doctor, 'id' | 'rating' | 'reviewCount' | 'nextAvailable' | 'bio'>) => void;
  onNavigate: (screen: ScreenId) => void;
}

const SPECIALTIES = [
  'Cardiology',
  'Dermatology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
  'Primary Care',
];

export function DoctorRegistration({ onRegisterDoctor, onNavigate }: DoctorRegistrationProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [specialty, setSpecialty] = useState('Cardiology');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [hospital, setHospital] = useState('');
  const [fee, setFee] = useState('175');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !licenseNumber.trim() || !hospital.trim()) return;
    onRegisterDoctor({
      name: name.trim(),
      specialty,
      licenseNumber: licenseNumber.trim(),
      hospital: hospital.trim(),
      fee: Number(fee) || 175,
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setLicenseNumber('');
    setHospital('');
    setFee('175');
  };

  return (
    <main className="py-12 px-6">
      <div className="max-w-3xl mx-auto rounded-xl bg-light-surface-container-lowest p-8 md:p-12 border border-light-outline-variant/60 shadow-[0_16px_40px_-16px_rgba(0,66,157,0.1)] flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-4">
            <span className="font-body text-body-sm text-light-secondary">
              Provider Onboarding
            </span>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="font-label text-label-md text-light-primary hover:underline"
            >
              Back to Home
            </button>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface">
            Join MediConnect as a Verified Doctor
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Submit your medical credentials for verification and start accepting in-clinic and
            telehealth bookings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="dr-name" className="font-label text-label-md text-light-on-surface">
                Full Name (with Title)
              </label>
              <input
                id="dr-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Sofia Alvarez, MD"
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="dr-email" className="font-label text-label-md text-light-on-surface">
                Work Email
              </label>
              <input
                id="dr-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="s.alvarez@hospital.org"
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="dr-spec" className="font-label text-label-md text-light-on-surface">
                Primary Specialty
              </label>
              <select
                id="dr-spec"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
              >
                {SPECIALTIES.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="dr-license"
                className="font-label text-label-md text-light-on-surface"
              >
                State Medical License #
              </label>
              <input
                id="dr-license"
                type="text"
                required
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder="NY-90412"
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-mono-sm text-light-on-surface"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="dr-hospital"
                className="font-label text-label-md text-light-on-surface"
              >
                Primary Hospital / Clinic
              </label>
              <input
                id="dr-hospital"
                type="text"
                required
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                placeholder="NYU Langone Health"
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="dr-fee" className="font-label text-label-md text-light-on-surface">
                Consultation Fee ($ USD)
              </label>
              <input
                id="dr-fee"
                type="number"
                required
                min={50}
                max={1000}
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md tabular-nums text-light-on-surface"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors shadow-sm"
          >
            Submit Application for Verification
          </button>

          {submitted && (
            <div className="rounded-lg bg-light-secondary-container text-light-on-secondary-container p-4 font-body text-body-md flex items-center justify-between gap-4">
              <span>
                Application submitted! Our credentialing team will review your medical license
                within 24–48 hours.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="font-label text-label-md underline shrink-0"
              >
                View Directory
              </button>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}

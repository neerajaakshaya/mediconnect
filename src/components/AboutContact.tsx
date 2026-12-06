import { FormEvent, useState } from 'react';
import { CARE_TEAM_IMAGE } from '../data/mediconnectData';
import { ScreenId } from '../types';
import { ResilientImage } from './ResilientImage';

interface AboutContactProps {
  onNavigate: (screen: ScreenId) => void;
}

export function AboutContact({ onNavigate }: AboutContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="py-12">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col gap-12">
        {/* About Us Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-sm text-light-secondary">
                New York Physician Network
              </span>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                Back to Home
              </button>
            </div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              About MediConnect
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Founded by physicians and healthcare technologists in New York, MediConnect makes
              finding trusted specialists and booking care transparent, fast, and stress-free.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              With over 2,400 board-certified doctors and 120+ supported insurance plans, we bridge
              the gap between patients and timely care—whether in a neighborhood clinic or via
              HIPAA-encrypted telehealth.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant/50 shadow-lg">
            <ResilientImage
              src={CARE_TEAM_IMAGE}
              alt="MediConnect care team"
              fallbackLabel="MediConnect Care Team"
              fallbackIcon="groups"
              className="w-full h-80 object-cover"
            />
          </div>
        </section>

        {/* Contact Us Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-8 border-t border-light-outline-variant/50">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface">
              Contact Us
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Questions about appointments, insurance, or clinic partnerships? Our care team is here
              24/7.
            </p>
            <div className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant pt-2">
              <p>
                <strong className="text-light-on-surface">Email:</strong> care@mediconnect.health
              </p>
              <p>
                <strong className="text-light-on-surface">Care Line:</strong> (800) 555-0194
              </p>
              <p>
                <strong className="text-light-on-surface">Headquarters:</strong> 350 Fifth Avenue,
                Suite 4200, New York, NY
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="cu-name" className="font-label text-label-md text-light-on-surface">
                  Your Name
                </label>
                <input
                  id="cu-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="cu-email"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Email Address
                </label>
                <input
                  id="cu-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@email.com"
                  className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="cu-msg" className="font-label text-label-md text-light-on-surface">
                Message
              </label>
              <textarea
                id="cu-msg"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you today?"
                className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg self-start hover:bg-light-primary-container transition-colors"
            >
              Send Message
            </button>

            {sent && (
              <div className="rounded-md bg-light-secondary-container text-light-on-secondary-container p-4 font-body text-body-sm">
                Message received! A MediConnect support specialist will reply within 2 hours.
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}

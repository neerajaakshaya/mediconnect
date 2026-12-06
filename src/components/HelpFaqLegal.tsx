import { useState } from 'react';
import { FAQ_ITEMS } from '../data/mediconnectData';
import { ScreenId } from '../types';

interface HelpFaqLegalProps {
  onNavigate: (screen: ScreenId) => void;
}

type HelpTab = 'faq' | 'privacy' | 'terms';

export function HelpFaqLegal({ onNavigate }: HelpFaqLegalProps) {
  const [activeTab, setActiveTab] = useState<HelpTab>('faq');

  return (
    <main className="py-12">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Help, FAQ &amp; Legal Policies
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Find answers to common questions, get patient support, and review our HIPAA privacy
              and terms.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="font-label text-label-lg text-light-primary hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            Back to Home
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('faq')}
            className={`px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
              activeTab === 'faq'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            FAQ &amp; Help Support
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
              activeTab === 'privacy'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
              activeTab === 'terms'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            Terms &amp; Conditions
          </button>
        </div>

        {/* 1. FAQ & Help Support */}
        {activeTab === 'faq' && (
          <section className="flex flex-col gap-4">
            <div className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Help &amp; Patient Support
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Need live assistance with an appointment, refund, or telehealth link? Call{' '}
                <strong className="text-light-primary">(800) 555-0194</strong> or email{' '}
                <strong className="text-light-primary">care@mediconnect.health</strong>.
              </p>
            </div>

            {FAQ_ITEMS.map((item) => (
              <details
                key={item.id}
                open={item.defaultOpen}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 p-6"
              >
                <summary className="font-title text-title-md text-light-on-surface cursor-pointer">
                  {item.question}
                </summary>
                <p className="pt-4 font-body text-body-md text-light-on-surface-variant">
                  {item.answer}
                </p>
              </details>
            ))}
          </section>
        )}

        {/* 2. Privacy Policy */}
        {activeTab === 'privacy' && (
          <section className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              HIPAA Privacy Policy
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              MediConnect encrypts all Protected Health Information (PHI) in transit and at rest
              using AES-256 encryption. We never sell or share your medical records with third
              parties without your explicit written authorization.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              All telehealth video and chat streams operate over end-to-end encrypted channels with
              Business Associate Agreements (BAA) covering clinical documentation, lab attachments,
              and HSA/FSA billing records.
            </p>
          </section>
        )}

        {/* 3. Terms & Conditions */}
        {activeTab === 'terms' && (
          <section className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Terms &amp; Conditions
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              MediConnect facilitates appointment scheduling and telehealth connectivity with
              independent, board-certified physicians. In case of a medical emergency, always dial
              911 immediately.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Appointments may be rescheduled or cancelled without penalty up to 24 hours prior to
              the scheduled visit window. Receipts generated after payment include itemized billing
              details eligible for HSA/FSA reimbursement.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

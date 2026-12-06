import { FormEvent, useEffect, useRef, useState } from 'react';
import { ChatMessage, ScreenId } from '../types';
import { DOCTOR_ELENA_IMAGE, PATIENT_PROFILE } from '../data/mediconnectData';
import { ResilientImage } from './ResilientImage';

interface OnlineConsultationProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function OnlineConsultation({
  messages,
  onSendMessage,
  onNavigate,
}: OnlineConsultationProps) {
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [callEnded, setCallEnded] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(12 * 60 + 42);
  const [draft, setDraft] = useState('');
  const chatBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (callEnded) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [callEnded]);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const formatDuration = (total: number) => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col">
      {/* Consultation Sub-Header matching Stitch Design */}
      <div className="bg-light-surface-container-lowest border-b border-light-outline-variant/60">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              aria-label="Back to Dashboard"
              className="w-10 h-10 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-primary hover:bg-light-surface-variant transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div>
              <h1 className="font-headline text-title-lg text-light-on-surface">
                Telehealth Video Consultation
              </h1>
              <p className="font-body text-body-sm text-light-secondary">
                HIPAA-Encrypted Session · ID: MC-2026-8493
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
            <span>{callEnded ? 'Session Paused' : `Live · ${formatDuration(elapsedSeconds)}`}</span>
          </div>
        </div>
      </div>

      <main className="py-8 flex-1">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Video Consultation Stage */}
          <section className="lg:col-span-8 flex flex-col gap-6">
            <div className="relative rounded-xl overflow-hidden bg-light-inverse-surface border border-light-outline-variant/60 shadow-xl">
              {callEnded ? (
                <div className="w-full h-[380px] sm:h-[460px] flex flex-col items-center justify-center gap-4 px-6 text-center text-light-inverse-on-surface bg-light-inverse-surface">
                  <span
                    className="material-symbols-outlined text-5xl text-light-secondary-container"
                    aria-hidden="true"
                  >
                    call_end
                  </span>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-headline text-headline-sm">Consultation Call Ended</h2>
                    <p className="font-body text-body-md text-light-inverse-on-surface/80">
                      Session MC-2026-8493 duration: {formatDuration(elapsedSeconds)}. Your visit
                      summary will be posted to your Patient Dashboard.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setCallEnded(false)}
                      className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
                    >
                      Rejoin Call
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('payment')}
                      className="px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-md"
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <ResilientImage
                    src={DOCTOR_ELENA_IMAGE}
                    alt="Dr. Elena Rostova on video call"
                    fallbackLabel="Dr. Elena Rostova, MD · Live Feed"
                    className="w-full h-[380px] sm:h-[460px] object-cover object-top opacity-95"
                  />

                  <div className="absolute top-4 left-4 px-4 py-1.5 rounded-md bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-label-sm">
                    Dr. Elena Rostova, MD · Cardiology
                  </div>

                  {screenSharing && (
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        present_to_all
                      </span>
                      <span>Sharing ECG Report</span>
                    </div>
                  )}

                  {/* Patient PiP */}
                  <div className="absolute bottom-6 right-4 w-36 h-24 rounded-lg bg-light-primary-container text-light-on-primary border-2 border-light-surface-container-lowest flex flex-col items-center justify-center font-headline text-title-md shadow-lg">
                    <span>{PATIENT_PROFILE.name}</span>
                    <span className="font-body text-label-sm text-light-on-primary-container">
                      {camOff ? 'Camera Off' : micMuted ? 'Muted' : 'Camera On'}
                    </span>
                  </div>
                </div>
              )}

              {/* Call Controls */}
              <div className="bg-light-inverse-surface/95 p-4 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setMicMuted((prev) => !prev)}
                  aria-label={micMuted ? 'Unmute microphone' : 'Mute microphone'}
                  aria-pressed={micMuted}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    micMuted
                      ? 'bg-light-error text-light-on-error'
                      : 'bg-light-surface-container-lowest/20 text-light-inverse-on-surface hover:bg-light-surface-container-lowest/30'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {micMuted ? 'mic_off' : 'mic'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCamOff((prev) => !prev)}
                  aria-label={camOff ? 'Turn camera on' : 'Turn camera off'}
                  aria-pressed={camOff}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    camOff
                      ? 'bg-light-error text-light-on-error'
                      : 'bg-light-surface-container-lowest/20 text-light-inverse-on-surface hover:bg-light-surface-container-lowest/30'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {camOff ? 'videocam_off' : 'videocam'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setScreenSharing((prev) => !prev)}
                  aria-label={screenSharing ? 'Stop sharing screen' : 'Share screen'}
                  aria-pressed={screenSharing}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    screenSharing
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-light-surface-container-lowest/20 text-light-inverse-on-surface hover:bg-light-surface-container-lowest/30'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    present_to_all
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCallEnded(true)}
                  aria-label="End consultation"
                  className="px-6 h-12 rounded-full bg-light-error text-light-on-error font-label text-label-md inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call_end
                  </span>
                  <span>End Call</span>
                </button>
              </div>
            </div>

            {/* Doctor & Patient Info + Appointment Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex flex-col gap-1.5">
                <h2 className="font-title text-title-md text-light-on-surface">
                  Consultation Participants
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  <strong className="text-light-on-surface">Doctor:</strong> Dr. Elena Rostova, MD
                  (Cardiology)
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  <strong className="text-light-on-surface">Patient:</strong> {PATIENT_PROFILE.name}{' '}
                  (ID: {PATIENT_PROFILE.id})
                </p>
              </div>

              <div className="rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex flex-col gap-1.5">
                <h2 className="font-title text-title-md text-light-on-surface">
                  Appointment Details
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  <strong className="text-light-on-surface">Reason:</strong> Annual Cardiac Checkup
                  &amp; ECG Review
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  <strong className="text-light-on-surface">Scheduled:</strong> Mon, Dec 7, 2026 ·
                  3:30 PM EST
                </p>
              </div>
            </div>
          </section>

          {/* Live Chat Interface */}
          <aside className="lg:col-span-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-[0_10px_30px_-10px_rgba(0,66,157,0.08)] flex flex-col">
            <div className="p-6 border-b border-light-outline-variant/50">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Consultation Chat
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Share symptoms or prescription questions
              </p>
            </div>

            <div
              ref={chatBoxRef}
              className="p-6 flex flex-col gap-4 h-[340px] overflow-y-auto"
            >
              {messages.map((msg) =>
                msg.sender === 'doctor' ? (
                  <div
                    key={msg.id}
                    className="self-start max-w-[85%] rounded-lg bg-light-surface-container-low p-4 font-body text-body-sm text-light-on-surface"
                  >
                    <p className="font-label text-label-sm text-light-primary pb-1">
                      {msg.senderName}
                    </p>
                    <p>{msg.text}</p>
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="self-end max-w-[85%] rounded-lg bg-light-primary text-light-on-primary p-4 font-body text-body-sm"
                  >
                    <p>{msg.text}</p>
                  </div>
                ),
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-light-outline-variant/50 flex items-center gap-2"
            >
              <input
                type="text"
                required
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                aria-label="Consultation chat message"
                className="flex-1 rounded-full border border-light-outline-variant bg-light-surface px-4 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </form>
          </aside>
        </div>
      </main>
    </div>
  );
}

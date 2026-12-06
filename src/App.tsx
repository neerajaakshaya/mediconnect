import { useMemo, useState } from 'react';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_DOCTORS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REVIEWS,
  INITIAL_TRANSACTIONS,
  PATIENT_PROFILE,
} from './data/mediconnectData';
import {
  Appointment,
  ChatMessage,
  Doctor,
  NotificationItem,
  ReviewItem,
  ScreenId,
  Transaction,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PatientDashboard } from './components/PatientDashboard';
import { OnlineConsultation } from './components/OnlineConsultation';
import { PaymentReceipts } from './components/PaymentReceipts';
import { NotificationCenter } from './components/NotificationCenter';
import { ReviewsRatings } from './components/ReviewsRatings';
import { EmergencyInformation } from './components/EmergencyInformation';
import { DoctorRegistration } from './components/DoctorRegistration';
import { AboutContact } from './components/AboutContact';
import { HelpFaqLegal } from './components/HelpFaqLegal';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('dashboard');
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const averageRating = useMemo(() => {
    const total = 212 + reviews.length;
    const score = (212 * 4.9 + reviews.reduce((acc, r) => acc + r.rating, 0)) / total;
    return score.toFixed(1);
  }, [reviews]);

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'patient',
      senderName: PATIENT_PROFILE.name,
      text,
      timestamp: 'Just now',
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const handleCompletePayment = (methodLabel: string): Transaction => {
    const txnId = `TXN-MC-${Math.floor(100000 + Math.random() * 900000)}`;
    const newTxn: Transaction = {
      id: txnId,
      doctorName: 'Dr. Elena Rostova, MD',
      specialty: 'Cardiology',
      date: 'Dec 5, 2026',
      method: methodLabel,
      amount: 165,
      status: 'Paid & Verified (HSA/FSA Eligible)',
    };
    setTransactions((prev) => [newTxn, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'payment',
        title: `Payment Confirmation — $165.00 Paid`,
        description: `Transaction ${txnId} completed via ${methodLabel}. Receipt is available in Billing.`,
        timeLabel: 'Just now',
        badgeLabel: 'Payment',
        read: false,
      },
      ...prev,
    ]);
    return newTxn;
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    );
  };

  const handleAddReview = (rating: number, text: string) => {
    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      patientName: PATIENT_PROFILE.name,
      visitInfo: 'Cardiology Visit · Just now',
      rating,
      comment: text,
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleRegisterDoctor = (
    docInput: Omit<Doctor, 'id' | 'rating' | 'reviewCount' | 'nextAvailable' | 'bio'>,
  ) => {
    const newDoc: Doctor = {
      ...docInput,
      id: `doc-${Date.now()}`,
      rating: 5.0,
      reviewCount: 1,
      nextAvailable: 'Wed, Dec 9 · 2:00 PM',
      bio: `Verified ${docInput.specialty} specialist practicing at ${docInput.hospital}.`,
    };
    setDoctors((prev) => [...prev, newDoc]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'booking',
        title: `Provider Application Submitted — ${docInput.name}`,
        description: `Credentialing review initiated for license ${docInput.licenseNumber} (${docInput.specialty}).`,
        timeLabel: 'Just now',
        badgeLabel: 'Onboarding',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleRescheduleAppointment = (id: string) => {
    const target = appointments.find((a) => a.id === id);
    if (!target) return;
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: 'Rescheduled',
              dateLabel: 'Thu, Dec 10, 2026 · 11:00 AM EST',
            }
          : a,
      ),
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'reschedule',
        title: `Appointment Rescheduled — #${target.id}`,
        description: `Your ${target.mode} visit with ${target.doctorName} moved to Thu, Dec 10 at 11:00 AM.`,
        timeLabel: 'Just now',
        badgeLabel: 'Rescheduled',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleCancelAppointment = (id: string) => {
    const target = appointments.find((a) => a.id === id);
    if (!target) return;
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a)),
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'cancel',
        title: `Appointment Cancelled — #${target.id}`,
        description: `Your visit with ${target.doctorName} was cancelled without penalty.`,
        timeLabel: 'Just now',
        badgeLabel: 'Cancelled',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleBookSpecialist = (doctor: Doctor) => {
    const apptId = `MC-2026-${Math.floor(8500 + Math.random() * 1400)}`;
    const newAppt: Appointment = {
      id: apptId,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      location: doctor.hospital,
      reason: `${doctor.specialty} Consultation`,
      dateLabel: doctor.nextAvailable,
      mode: 'Telehealth',
      status: 'Confirmed',
    };
    setAppointments((prev) => [newAppt, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        category: 'booking',
        title: `Booking Confirmed — ID #${apptId}`,
        description: `Your ${doctor.specialty} consultation with ${doctor.name} has been confirmed.`,
        timeLabel: 'Just now',
        badgeLabel: 'Confirmed',
        read: false,
      },
      ...prev,
    ]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Navbar
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        unreadCount={unreadCount}
      />

      <div className="flex-1">
        {activeScreen === 'dashboard' && (
          <PatientDashboard
            doctors={doctors}
            appointments={appointments}
            unreadNotifications={unreadCount}
            reviewCount={212 + reviews.length}
            averageRating={averageRating}
            onNavigate={setActiveScreen}
            onRescheduleAppointment={handleRescheduleAppointment}
            onCancelAppointment={handleCancelAppointment}
            onBookSpecialist={handleBookSpecialist}
          />
        )}

        {activeScreen === 'consultation' && (
          <OnlineConsultation
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'payment' && (
          <PaymentReceipts
            transactions={transactions}
            onCompletePayment={handleCompletePayment}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'notifications' && (
          <NotificationCenter
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onToggleRead={handleToggleRead}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'reviews' && (
          <ReviewsRatings
            reviews={reviews}
            onAddReview={handleAddReview}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'emergency' && (
          <EmergencyInformation onNavigate={setActiveScreen} />
        )}

        {activeScreen === 'doctor-registration' && (
          <DoctorRegistration
            onRegisterDoctor={handleRegisterDoctor}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'about' && <AboutContact onNavigate={setActiveScreen} />}

        {activeScreen === 'help' && <HelpFaqLegal onNavigate={setActiveScreen} />}
      </div>

      <Footer onNavigate={setActiveScreen} />
    </div>
  );
}

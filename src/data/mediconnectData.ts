import {
  Appointment,
  ChatMessage,
  Doctor,
  NotificationItem,
  ReviewItem,
  Transaction,
} from '../types';

export const DOCTOR_ELENA_IMAGE =
  '/src/assets/images/doctor_elena_rostova_1796538443178.jpg';

export const CARE_TEAM_IMAGE =
  '/src/assets/images/mediconnect_care_team_1796538443964.jpg';

export const PATIENT_PROFILE = {
  id: 'MC-PT-4092',
  name: 'Alex Rivera',
  email: 'alex@email.com',
  upiId: 'alex.rivera@okaxis',
  cardLast4: '8810',
  insurancePlan: 'BlueCross Horizon PPO',
};

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-elena',
    name: 'Dr. Elena Rostova, MD',
    specialty: 'Cardiology',
    hospital: 'Mount Sinai Heart Center',
    licenseNumber: 'NY-78410',
    fee: 180,
    rating: 4.9,
    reviewCount: 214,
    nextAvailable: 'Mon, Dec 7 · 3:30 PM',
    imageUrl: DOCTOR_ELENA_IMAGE,
    bio: 'Board-certified cardiologist specializing in preventive heart care, 12-lead ECG interpretation, and longitudinal hypertension management.',
  },
  {
    id: 'doc-priya',
    name: 'Dr. Priya Nair, MD',
    specialty: 'Pediatrics',
    hospital: 'NYU Langone Pediatrics',
    licenseNumber: 'NY-82341',
    fee: 130,
    rating: 4.9,
    reviewCount: 168,
    nextAvailable: 'Tue, Dec 8 · 11:00 AM',
    bio: 'Pediatrician focused on adolescent wellness, developmental screenings, and rapid same-day respiratory care.',
  },
  {
    id: 'doc-marcus',
    name: 'Dr. Marcus Vance, MD',
    specialty: 'Neurology',
    hospital: 'Weill Cornell Medicine',
    licenseNumber: 'NY-64902',
    fee: 210,
    rating: 4.8,
    reviewCount: 142,
    nextAvailable: 'Fri, Dec 11 · 10:15 AM',
    bio: 'Neurologist treating migraine syndromes, sleep disorders, and neuromuscular recovery via hybrid clinic and telehealth visits.',
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'MC-2026-8493',
    doctorId: 'doc-elena',
    doctorName: 'Dr. Elena Rostova, MD',
    specialty: 'Cardiology',
    location: 'HIPAA-Encrypted Telehealth',
    reason: 'Annual Cardiac Checkup & ECG Review',
    dateLabel: 'Mon, Dec 7, 2026 · 3:30 PM EST',
    mode: 'Telehealth',
    status: 'Upcoming',
  },
  {
    id: 'MC-2026-8492',
    doctorId: 'doc-elena',
    doctorName: 'Dr. Elena Rostova, MD',
    specialty: 'Cardiology',
    location: 'Mount Sinai Heart Center',
    reason: 'Follow-up Lipid & Blood Pressure Panel',
    dateLabel: 'Tomorrow · 3:30 PM EST',
    mode: 'In-Clinic',
    status: 'Confirmed',
  },
  {
    id: 'MC-2026-8410',
    doctorId: 'doc-marcus',
    doctorName: 'Dr. Marcus Vance, MD',
    specialty: 'Neurology',
    location: 'HIPAA-Encrypted Telehealth',
    reason: 'Sleep & Migraine Evaluation',
    dateLabel: 'Fri, Dec 11, 2026 · 10:15 AM EST',
    mode: 'Telehealth',
    status: 'Rescheduled',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'doctor',
    senderName: 'Dr. Elena Rostova',
    text: 'Hello Alex! I have your latest 12-Lead ECG report open. How have your energy levels been this week?',
    timestamp: '3:31 PM',
  },
  {
    id: 'msg-2',
    sender: 'patient',
    senderName: 'Alex Rivera',
    text: 'Much better since starting the morning walks—no dizziness at all.',
    timestamp: '3:32 PM',
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-MC-994021',
    doctorName: 'Dr. Elena Rostova, MD',
    specialty: 'Cardiology',
    date: 'Dec 5, 2026',
    method: 'UPI',
    amount: 165,
    status: 'Paid & Verified (HSA/FSA Eligible)',
  },
  {
    id: 'TXN-MC-981140',
    doctorName: 'Dr. Priya Nair, MD',
    specialty: 'Pediatrics',
    date: 'Nov 18, 2026',
    method: 'Card •••• 8810',
    amount: 130,
    status: 'Paid & Verified (HSA/FSA Eligible)',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    category: 'reminder',
    title: 'Appointment Reminder — Tomorrow at 3:30 PM',
    description: 'In-Clinic visit with Dr. Elena Rostova, MD at Mount Sinai Heart Center.',
    timeLabel: '2 hours ago',
    badgeLabel: 'Reminder',
    read: false,
  },
  {
    id: 'notif-2',
    category: 'booking',
    title: 'Booking Confirmed — ID #MC-2026-8492',
    description: 'Your Cardiology consultation with Dr. Elena Rostova has been confirmed.',
    timeLabel: 'Yesterday',
    badgeLabel: 'Confirmed',
    read: false,
  },
  {
    id: 'notif-3',
    category: 'payment',
    title: 'Payment Confirmation — $165.00 Paid',
    description: 'Transaction TXN-MC-994021 completed via UPI. Receipt is available in Billing.',
    timeLabel: 'Dec 4, 2026',
    badgeLabel: 'Payment',
    read: false,
  },
  {
    id: 'notif-4',
    category: 'reschedule',
    title: 'Appointment Rescheduled',
    description: 'Your Telehealth visit with Dr. Marcus Vance moved to Fri, Dec 11 at 10:15 AM.',
    timeLabel: 'Dec 2, 2026',
    badgeLabel: 'Rescheduled',
    read: true,
  },
  {
    id: 'notif-5',
    category: 'cancel',
    title: 'Appointment Cancelled',
    description: 'Your Nov 5 consultation with Dr. David Chen was cancelled without penalty.',
    timeLabel: 'Nov 4, 2026',
    badgeLabel: 'Cancelled',
    read: true,
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    patientName: 'Hannah Morales',
    visitInfo: 'Cardiology Visit · Nov 2026',
    rating: 5,
    comment:
      '"Dr. Rostova walked me through every detail of my ECG and answered all of my questions without rushing. Truly exceptional care."',
    doctorResponse: {
      doctorName: 'Dr. Elena Rostova, MD',
      text: "Thank you, Hannah! It was a pleasure seeing you, and I'm glad our care plan is working well for you.",
    },
  },
  {
    id: 'rev-2',
    patientName: 'Arthur Pendelton',
    visitInfo: 'Preventive Screening · Oct 2026',
    rating: 5,
    comment:
      '"Zero wait time, clear explanation of lab results, and my prescription was sent to my pharmacy immediately."',
    doctorResponse: {
      doctorName: 'Dr. Elena Rostova, MD',
      text: 'Appreciate the kind words, Arthur! See you at your 6-month checkup.',
    },
  },
];

export const EMERGENCY_HOSPITALS = [
  {
    id: 'hosp-1',
    name: 'Mount Sinai Hospital Emergency Dept.',
    address: '1468 Madison Ave, New York, NY 10029',
    distance: '0.8 mi',
    hours: 'Open 24 Hours · Est. Wait: 18 min',
    phone: '(212) 241-7171',
  },
  {
    id: 'hosp-2',
    name: 'NYU Langone Ronald O. Perelman ER',
    address: '570 First Ave, New York, NY 10016',
    distance: '1.9 mi',
    hours: 'Open 24 Hours · Est. Wait: 24 min',
    phone: '(212) 263-5550',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'How do I reschedule or cancel an appointment?',
    answer:
      'Open your Patient Dashboard, go to My Appointments, and select Reschedule or Cancel at least 24 hours before your scheduled visit.',
    defaultOpen: true,
  },
  {
    id: 'faq-2',
    question: 'How do I download my medical receipts and prescriptions?',
    answer:
      'Prescriptions are available under the Prescriptions section in your Patient Dashboard, and itemized HSA/FSA receipts are in the Payment & Billing section.',
    defaultOpen: false,
  },
  {
    id: 'faq-3',
    question: 'How do I join my HIPAA-encrypted telehealth video call?',
    answer:
      'Click "Join Telehealth Call" from your Patient Dashboard or the Consultation tab 5 minutes before your scheduled appointment time. Make sure camera and microphone permissions are enabled.',
    defaultOpen: false,
  },
  {
    id: 'faq-4',
    question: 'Which insurance plans and HSA/FSA cards are supported?',
    answer:
      'MediConnect supports 120+ national and regional insurance plans. All consultation receipts include itemized CPT-ready documentation eligible for HSA and FSA reimbursement.',
    defaultOpen: false,
  },
];

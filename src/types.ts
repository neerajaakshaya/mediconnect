export type ScreenId =
  | 'dashboard'
  | 'consultation'
  | 'payment'
  | 'notifications'
  | 'reviews'
  | 'emergency'
  | 'doctor-registration'
  | 'about'
  | 'help';

export type NotificationCategory =
  | 'all'
  | 'reminder'
  | 'booking'
  | 'reschedule'
  | 'cancel'
  | 'payment';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  licenseNumber: string;
  fee: number;
  rating: number;
  reviewCount: number;
  nextAvailable: string;
  imageUrl?: string;
  bio: string;
}

export interface ChatMessage {
  id: string;
  sender: 'doctor' | 'patient';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Transaction {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  method: string;
  amount: number;
  status: string;
}

export interface NotificationItem {
  id: string;
  category: Exclude<NotificationCategory, 'all'>;
  title: string;
  description: string;
  timeLabel: string;
  badgeLabel: string;
  read: boolean;
}

export interface ReviewItem {
  id: string;
  patientName: string;
  visitInfo: string;
  rating: number;
  comment: string;
  doctorResponse?: {
    doctorName: string;
    text: string;
  };
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  location: string;
  reason: string;
  dateLabel: string;
  mode: 'Telehealth' | 'In-Clinic';
  status: 'Confirmed' | 'Upcoming' | 'Rescheduled' | 'Cancelled';
}

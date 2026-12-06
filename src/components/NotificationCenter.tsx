import { useState } from 'react';
import { NotificationCategory, NotificationItem, ScreenId } from '../types';

interface NotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onToggleRead: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

const FILTER_OPTIONS: { id: NotificationCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'reminder', label: 'Reminders' },
  { id: 'booking', label: 'Bookings' },
  { id: 'reschedule', label: 'Rescheduled' },
  { id: 'cancel', label: 'Cancelled' },
  { id: 'payment', label: 'Payments' },
];

export function NotificationCenter({
  notifications,
  onMarkAllRead,
  onToggleRead,
  onNavigate,
}: NotificationCenterProps) {
  const [filter, setFilter] = useState<NotificationCategory>('all');

  const filtered =
    filter === 'all' ? notifications : notifications.filter((n) => n.category === filter);

  const getIconMeta = (cat: NotificationItem['category']) => {
    switch (cat) {
      case 'reminder':
        return {
          icon: 'alarm',
          circleClass: 'bg-light-surface-variant text-light-primary',
          labelClass: 'text-light-primary',
        };
      case 'booking':
        return {
          icon: 'check_circle',
          circleClass: 'bg-light-secondary-container text-light-on-secondary-container',
          labelClass: 'text-light-secondary',
        };
      case 'payment':
        return {
          icon: 'payments',
          circleClass: 'bg-light-secondary-container text-light-on-secondary-container',
          labelClass: 'text-light-secondary',
        };
      case 'reschedule':
        return {
          icon: 'update',
          circleClass: 'bg-light-surface-variant text-light-primary',
          labelClass: 'text-light-primary',
        };
      case 'cancel':
        return {
          icon: 'event_busy',
          circleClass: 'bg-light-error-container text-light-on-error-container',
          labelClass: 'text-light-error',
        };
    }
  };

  return (
    <main className="py-12">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Notification Center
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Stay updated on reminders, bookings, reschedules, cancellations, and payments.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="px-5 py-2.5 rounded-full border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-light-surface-container-low whitespace-nowrap"
            >
              Mark All as Read
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
            >
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
                filter === opt.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="flex flex-col gap-4">
          {filtered.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 text-center flex flex-col items-center gap-2">
              <p className="font-title text-title-md text-light-on-surface">
                No notifications in this category
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                Show all notifications
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const meta = getIconMeta(item.category);
              return (
                <article
                  key={item.id}
                  onClick={() => onToggleRead(item.id)}
                  className={`cursor-pointer rounded-lg bg-light-surface-container-lowest p-6 border border-light-outline-variant/60 flex items-start justify-between gap-4 transition-opacity hover:border-light-primary/60 ${
                    item.read ? 'opacity-70' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${meta.circleClass}`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {meta.icon}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-title text-title-md text-light-on-surface">
                        {item.title}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-2 pt-1 font-mono text-mono-sm text-light-on-surface-variant">
                        <span className={meta.labelClass}>{item.timeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.read ? 'Read' : 'Unread'}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`font-label text-label-sm shrink-0 ${meta.labelClass}`}>
                    {item.badgeLabel}
                  </span>
                </article>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
}

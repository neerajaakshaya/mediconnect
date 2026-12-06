import { FormEvent, useState } from 'react';
import { ReviewItem, ScreenId } from '../types';
import { PATIENT_PROFILE } from '../data/mediconnectData';

interface ReviewsRatingsProps {
  reviews: ReviewItem[];
  onAddReview: (rating: number, text: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function ReviewsRatings({ reviews, onAddReview, onNavigate }: ReviewsRatingsProps) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const totalCount = 212 + reviews.length; // Baseline 214 reviews with initial 2 featured
  const avgScore = (
    (212 * 4.9 + reviews.reduce((acc, r) => acc + r.rating, 0)) /
    totalCount
  ).toFixed(1);

  const fiveStarPct = Math.round(
    ((193 + reviews.filter((r) => r.rating === 5).length) / totalCount) * 100,
  );
  const fourStarPct = Math.round(
    ((15 + reviews.filter((r) => r.rating === 4).length) / totalCount) * 100,
  );
  const threeOrLessPct = Math.max(0, 100 - fiveStarPct - fourStarPct);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = comment.trim();
    if (!trimmed) return;
    onAddReview(rating, trimmed);
    setComment('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <main className="py-12">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Rating Summary & Write Review */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-display-lg text-light-primary tabular-nums">
                {avgScore}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                out of 5.0 ({totalCount} Reviews)
              </span>
            </div>
            <div className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
              <div className="flex items-center gap-3">
                <span className="w-7 tabular-nums">5 ★</span>
                <div className="flex-1 h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-light-secondary"
                    style={{ width: `${fiveStarPct}%` }}
                  />
                </div>
                <span className="w-9 text-right tabular-nums">{fiveStarPct}%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-7 tabular-nums">4 ★</span>
                <div className="flex-1 h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-light-primary"
                    style={{ width: `${fourStarPct}%` }}
                  />
                </div>
                <span className="w-9 text-right tabular-nums">{fourStarPct}%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-7 tabular-nums">3 ★</span>
                <div className="flex-1 h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-light-outline"
                    style={{ width: `${threeOrLessPct}%` }}
                  />
                </div>
                <span className="w-9 text-right tabular-nums">{threeOrLessPct}%</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4"
          >
            <h2 className="font-headline text-headline-sm text-light-on-surface">Write a Review</h2>
            <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  className={`p-1 transition-colors ${
                    star <= rating ? 'text-light-secondary' : 'text-light-outline-variant'
                  }`}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                </button>
              ))}
              <span className="ml-2 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {rating}.0 / 5.0
              </span>
            </div>

            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={`Share your experience with Dr. Elena Rostova as ${PATIENT_PROFILE.name}...`}
              aria-label="Review comment"
              className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
            />
            <button
              type="submit"
              className="py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
            >
              Submit Review
            </button>
            {submittedNotice && (
              <p className="font-body text-body-sm text-light-secondary">
                Thank you! Your verified patient review has been published.
              </p>
            )}
          </form>
        </aside>

        {/* Right: Written Reviews + Doctor Responses */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface">
              Verified Patient Reviews
            </h1>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
            >
              Back to Doctor Profile
            </button>
          </div>

          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {rev.patientName}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {rev.visitInfo}
                  </p>
                </div>
                <span className="font-label text-label-md text-light-secondary tabular-nums shrink-0">
                  {rev.rating.toFixed(1)} ★
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">{rev.comment}</p>
              {rev.doctorResponse && (
                <div className="rounded-md bg-light-surface-container-low p-4 border border-light-outline-variant/50">
                  <p className="font-label text-label-sm text-light-secondary pb-1">
                    Response from {rev.doctorResponse.doctorName}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {rev.doctorResponse.text}
                  </p>
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

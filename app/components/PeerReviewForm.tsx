'use client';

import { FormEvent, useState } from 'react';

export type PeerReview = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type PeerReviewSubmission = {
  id: string;
  author: string;
  title: string;
  language: 'Python' | 'JavaScript' | 'Java' | 'C++' | 'C#' | 'Kotlin' | 'R' | 'SQL';
  prompt: string;
  code: string;
  createdAt: string;
  reviews: PeerReview[];
};

type PeerReviewFormProps = {
  submissionId: string;
  defaultAuthor: string;
  onReviewed: (submission: PeerReviewSubmission, shared: boolean) => void;
  onError: (message: string) => void;
  onStatus: (message: string) => void;
};

export default function PeerReviewForm({
  submissionId,
  defaultAuthor,
  onReviewed,
  onError,
  onStatus,
}: PeerReviewFormProps) {
  const [author, setAuthor] = useState(defaultAuthor);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    onError('');
    onStatus('');

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'review',
          submissionId,
          author,
          rating,
          comment,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Could not submit your feedback.');

      onReviewed(data.submission, Boolean(data.shared));
      setComment('');
      onStatus('Feedback added. Thanks for helping another learner.');
    } catch (error: unknown) {
      onError(error instanceof Error ? error.message : 'Could not submit your feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="peer-review-form" onSubmit={submitReview}>
      <h4>Leave constructive feedback</h4>
      <label>
        Display name
        <input
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          minLength={2}
          maxLength={40}
          required
        />
      </label>
      <label>
        Rating
        <select value={rating} onChange={(event) => setRating(Number(event.target.value))}>
          {[5, 4, 3, 2, 1].map((option) => (
            <option key={option} value={option}>{option} / 5</option>
          ))}
        </select>
      </label>
      <label>
        Feedback
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Share one strength and one actionable suggestion."
          minLength={8}
          maxLength={1_000}
          required
        />
      </label>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Submit feedback'}
      </button>
    </form>
  );
}

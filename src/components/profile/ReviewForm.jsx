import { useState } from "react";
import { Star, Loader2, MessageSquare, User } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ReviewForm({ onSubmit, submitting }) {
  const { t } = useLanguage();
  const [clientName, setClientName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    if (!comment.trim()) return;

    onSubmit?.({
      clientName: clientName.trim(),
      rating,
      comment: comment.trim(),
    });

    // Reset form
    setClientName("");
    setRating(5);
    setComment("");
  };

  return (
    <div className="rounded-2xl border border-surface-200 bg-white p-6 shadow-card">
      <h3 className="font-display text-lg font-bold text-surface-800 mb-4">
        {t("profile_write_review")}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label htmlFor="rev-name" className="mb-1.5 block text-sm font-semibold text-surface-700">
            <User className="mr-1 inline h-4 w-4 text-primary-500" />
            {t("profile_review_name")}
          </label>
          <input
            id="rev-name"
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            disabled={submitting}
            className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none disabled:opacity-50"
            placeholder="e.g. Priya Sharma"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-surface-700">
            {t("profile_review_rating")}
          </label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const activeRating = hoverRating || rating;
              const isFilled = star <= activeRating;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  disabled={submitting}
                  className="p-1 transition-transform hover:scale-110 disabled:opacity-50 disabled:hover:scale-100"
                  aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                >
                  <Star
                    className={`h-7 w-7 transition-colors duration-150 ${
                      isFilled
                        ? "fill-accent text-accent animate-scale-in"
                        : "text-surface-200 hover:text-accent"
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-2 text-sm font-bold text-surface-600">
              {hoverRating || rating} / 5
            </span>
          </div>
        </div>

        {/* Feedback Comment */}
        <div>
          <label htmlFor="rev-comment" className="mb-1.5 block text-sm font-semibold text-surface-700">
            <MessageSquare className="mr-1 inline h-4 w-4 text-primary-500" />
            {t("profile_review_comment")}
          </label>
          <textarea
            id="rev-comment"
            rows={4}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={submitting}
            className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none resize-none disabled:opacity-50"
            placeholder="Write your review comments here..."
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting || !clientName.trim() || !comment.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            t("profile_review_submit")
          )}
        </button>
      </form>
    </div>
  );
}

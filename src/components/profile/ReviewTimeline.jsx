import { Star, MessageSquare } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useEffect, useRef, useState } from "react";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating ? "fill-accent text-accent" : "text-surface-200"
          }`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const date = new Date(review.timestamp).toLocaleDateString("en-IN", {
    year: "numeric", month: "short", day: "numeric",
  });

  return (
    <div
      ref={ref}
      className={`relative pl-8 transition-all duration-500 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Timeline Dot */}
      <div className="absolute left-0 top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary-400 bg-white">
        <div className="h-2 w-2 rounded-full bg-primary-500" />
      </div>

      {/* Timeline Line (connects to next) */}
      <div className="absolute left-[9px] top-6 -bottom-6 w-0.5 bg-surface-200 last:hidden" />

      {/* Review Content */}
      <div className="rounded-xl border border-surface-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-card">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-surface-800">{review.clientName}</p>
            <p className="mt-0.5 text-xs text-surface-400">{date}</p>
          </div>
          <StarRating rating={review.rating} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-surface-600">{review.comment}</p>
      </div>
    </div>
  );
}

export default function ReviewTimeline({ reviews }) {
  const { t } = useLanguage();

  if (!reviews || reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-surface-300 bg-surface-50 py-16 text-center">
        <MessageSquare className="mb-3 h-10 w-10 text-surface-300" />
        <p className="text-sm text-surface-500">{t("profile_no_reviews")}</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-6 font-display text-xl font-bold text-surface-800">
        {t("profile_reviews")}
        <span className="ml-2 text-base font-normal text-surface-400">({reviews.length})</span>
      </h3>

      <div className="space-y-6">
        {reviews.map((review, index) => (
          <ReviewCard key={review.reviewId} review={review} index={index} />
        ))}
      </div>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft, Star, Loader2 } from "lucide-react";
import mockProfiles from "../data/mockProfiles";
import ProfileSidebar from "../components/profile/ProfileSidebar";
import ReviewTimeline from "../components/profile/ReviewTimeline";
import ReviewForm from "../components/profile/ReviewForm";
import SOSButton from "../components/features/SOSButton";
import { useToast } from "../components/ui/Toast";
import { useLanguage } from "../context/LanguageContext";
import { db } from "../firebase";
import {
  doc,
  onSnapshot,
  collection,
  addDoc,
  updateDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

export default function ProfileDetail() {
  const { id } = useParams();
  const toast = useToast();
  const { t } = useLanguage();
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const isMock = id.startsWith("prof-");

  // ─── Profile listener ───
  useEffect(() => {
    setLoading(true);

    if (isMock) {
      const mockProfile = mockProfiles.find((p) => p.uid === id);
      setProfile(mockProfile || null);
      setReviews(mockProfile?.reviews || []);
      setLoading(false);
      return;
    }

    const docRef = doc(db, "profiles", id);
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setProfile({ uid: docSnap.id, ...docSnap.data() });
        } else {
          setProfile(null);
        }
        setLoading(false);
      },
      (err) => {
        console.error("Failed to fetch profile:", err);
        setProfile(null);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [id, isMock]);

  // ─── Reviews subcollection listener (Firestore profiles only) ───
  useEffect(() => {
    if (isMock) return; // mock reviews are set above

    const reviewsRef = collection(db, "profiles", id, "reviews");
    const q = query(reviewsRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetched = snapshot.docs.map((d) => ({
          reviewId: d.id,
          ...d.data(),
          // Normalise timestamp for display
          timestamp: d.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        }));
        setReviews(fetched);
      },
      (err) => {
        console.error("Failed to fetch reviews:", err);
      }
    );

    return () => unsubscribe();
  }, [id, isMock]);

  // ─── Submit review ───
  const handleReviewSubmit = async (newReview) => {
    setReviewSubmitting(true);
    try {
      if (isMock) {
        // Mock profile: mutate in-memory only
        const reviewObject = {
          reviewId: Date.now().toString(),
          clientName: newReview.clientName,
          rating: newReview.rating,
          comment: newReview.comment,
          timestamp: new Date().toISOString(),
        };
        const mockIdx = mockProfiles.findIndex((p) => p.uid === id);
        if (mockIdx !== -1) {
          const updated = [reviewObject, ...(mockProfiles[mockIdx].reviews || [])];
          mockProfiles[mockIdx].reviews = updated;
          mockProfiles[mockIdx].totalReviews = updated.length;
          mockProfiles[mockIdx].averageRating = parseFloat(
            (updated.reduce((s, r) => s + r.rating, 0) / updated.length).toFixed(1)
          );
          setProfile({ ...mockProfiles[mockIdx] });
          setReviews(updated);
        }
      } else {
        // Firestore: write to reviews subcollection
        const reviewsRef = collection(db, "profiles", id, "reviews");
        await addDoc(reviewsRef, {
          clientName: newReview.clientName,
          rating: newReview.rating,
          comment: newReview.comment,
          createdAt: serverTimestamp(),
        });

        // Update summary fields on the profile document
        const allReviews = [newReview, ...reviews];
        const totalReviews = allReviews.length;
        const averageRating = parseFloat(
          (allReviews.reduce((s, r) => s + r.rating, 0) / totalReviews).toFixed(1)
        );
        await updateDoc(doc(db, "profiles", id), { averageRating, totalReviews });
      }

      toast.success(t("profile_review_success") || "Review submitted successfully!");
    } catch (err) {
      console.error("Error submitting review:", err);
      toast.error("Failed to submit review. Please try again.");
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 text-6xl">😕</div>
        <h2 className="font-display text-2xl font-bold text-surface-800">Profile Not Found</h2>
        <p className="mt-2 text-surface-500">The professional you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white no-underline shadow-md hover:bg-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm text-surface-500 no-underline transition-colors hover:text-primary-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all professionals
      </Link>

      {/* Main Layout */}
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left Sidebar */}
        <aside className="w-full shrink-0 lg:w-80">
          <ProfileSidebar profile={profile} />

          {/* SOS for professionals */}
          <div className="mt-6">
            <SOSButton />
          </div>
        </aside>

        {/* Right Content */}
        <main className="flex-1">
          {/* Rating Overview */}
          <div className="mb-8 rounded-2xl border border-surface-200 bg-white p-6 shadow-card">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                <span className="font-display text-3xl font-bold text-amber-700">{profile.averageRating || 0}</span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`h-5 w-5 ${
                        s <= Math.round(profile.averageRating || 0)
                          ? "fill-accent text-accent"
                          : "text-surface-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-1 text-sm text-surface-500">
                  Based on {reviews.length} review{reviews.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <ReviewTimeline reviews={reviews} />

          {/* Write a Review Form */}
          <div className="mt-8">
            <ReviewForm onSubmit={handleReviewSubmit} submitting={reviewSubmitting} />
          </div>
        </main>
      </div>
    </div>
  );
}

import { useState, useMemo, useEffect } from "react";
import HeroSection from "../components/landing/HeroSection";
import SearchBar from "../components/landing/SearchBar";
import FilterPanel from "../components/landing/FilterPanel";
import ProfileCard from "../components/landing/ProfileCard";
import mockProfiles from "../data/mockProfiles";
import { useLanguage } from "../context/LanguageContext";
import { db } from "../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { Loader2 } from "lucide-react";

// Haversine formula to compute distance in km
function calculateProximity(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1)); // Rounded to 1 decimal place
}

export default function Landing() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [usingDefaultLocation, setUsingDefaultLocation] = useState(false);
  const [filters, setFilters] = useState({
    distance: 5,
    rating: null,
    skills: [],
    budget: 10000,
  });

  // Get user geolocation on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setUsingDefaultLocation(false);
        },
        (error) => {
          console.warn("Client geolocation denied or failed, using Raipur center:", error);
          setUserLocation({ lat: 21.2514, lng: 81.6296 });
          setUsingDefaultLocation(true);
        }
      );
    } else {
      setUserLocation({ lat: 21.2514, lng: 81.6296 });
      setUsingDefaultLocation(true);
    }
  }, []);

  // ─── Real-time listener for approved profiles from Firestore ───
  useEffect(() => {
    const q = query(
      collection(db, "profiles"),
      where("status", "==", "approved")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const firestoreProfiles = snapshot.docs.map((doc) => ({
          uid: doc.id,
          ...doc.data(),
        }));

        if (firestoreProfiles.length > 0) {
          setProfiles(firestoreProfiles);
        } else {
          // Fallback to mock data if no approved profiles yet
          setProfiles(mockProfiles);
        }
        setLoading(false);
      },
      (err) => {
        console.error("Failed to fetch profiles from Firestore:", err);
        // Graceful degradation — use mock data
        setProfiles(mockProfiles);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Calculate distance for all profiles
  const profilesWithDistance = useMemo(() => {
    return profiles.map((p) => {
      let lat = null;
      let lng = null;

      if (p.location && p.location.lat && p.location.lng) {
        lat = p.location.lat;
        lng = p.location.lng;
      } else if (p.latitude && p.longitude) {
        lat = p.latitude;
        lng = p.longitude;
      }
      // Profiles with no stored coordinates get distance=null → skipped by distance filter

      const distance = userLocation && lat && lng
        ? calculateProximity(userLocation.lat, userLocation.lng, lat, lng)
        : null;

      return { ...p, distance };
    });
  }, [profiles, userLocation]);

  const filteredProfiles = useMemo(() => {
    const filtered = profilesWithDistance.filter((p) => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          (p.name || "").toLowerCase().includes(q) ||
          (p.skills || []).some((s) => s.toLowerCase().includes(q)) ||
          (p.residentAddress || "").toLowerCase().includes(q) ||
          (p.speciality || "").toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      // Rating
      if (filters.rating && (p.averageRating || 0) < filters.rating) return false;

      // Skills
      if (filters.skills.length > 0) {
        const hasSkill = filters.skills.some((fs) =>
          (p.skills || []).some((ps) => ps.toLowerCase().includes(fs.toLowerCase()))
        );
        if (!hasSkill) return false;
      }

      // Budget
      if (filters.budget && (p.monthlyRate || 0) > filters.budget) return false;

      // Distance radius filter
      if (filters.distance && p.distance !== null && p.distance > filters.distance) {
        return false;
      }

      return true;
    });

    // Sort by distance (nearest first)
    return filtered.sort((a, b) => {
      if (a.distance === null && b.distance === null) return 0;
      if (a.distance === null) return 1;
      if (b.distance === null) return -1;
      return a.distance - b.distance;
    });
  }, [searchQuery, filters, profilesWithDistance]);

  return (
    <div>
      <HeroSection />

      {/* Search Section */}
      <div className="relative -mt-8 z-10 px-4">
        <SearchBar
          onSearch={setSearchQuery}
          onRadiusChange={(r) => setFilters((prev) => ({ ...prev, distance: r }))}
        />
      </div>

      {/* Main Content */}
      <section id="professionals" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters */}
          <aside className="w-full shrink-0 lg:w-72 lg:sticky lg:top-24 lg:self-start">
            <FilterPanel filters={filters} onFilterChange={setFilters} />
          </aside>

          {/* Profile Grid */}
          <div className="flex-1">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="font-display text-2xl font-bold text-surface-800">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin text-primary-500" />
                    Loading professionals...
                  </span>
                ) : (
                  `${filteredProfiles.length} Professional${filteredProfiles.length !== 1 ? "s" : ""} Found`
                )}
              </h2>
              {!loading && userLocation && (
                <span className="text-xs font-semibold text-surface-500 bg-surface-100 rounded-full px-3 py-1.5 flex items-center gap-1.5 self-start sm:self-auto shadow-sm">
                  <span className={`inline-block h-2 w-2 rounded-full ${usingDefaultLocation ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
                  {usingDefaultLocation ? "Default Location (Raipur)" : "Near Your Pinned Location"}
                </span>
              )}
            </div>

            {loading ? (
              <div className="stagger-children grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse rounded-2xl border border-surface-200 bg-white shadow-card">
                    <div className="flex items-center justify-center bg-surface-100 py-8">
                      <div className="h-24 w-24 rounded-full bg-surface-200" />
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="h-5 w-3/4 rounded bg-surface-200" />
                      <div className="h-3 w-1/2 rounded bg-surface-100" />
                      <div className="flex gap-2">
                        <div className="h-6 w-16 rounded-full bg-surface-100" />
                        <div className="h-6 w-20 rounded-full bg-surface-100" />
                      </div>
                      <div className="h-10 rounded-xl bg-surface-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProfiles.length > 0 ? (
              <div className="stagger-children grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProfiles.map((profile) => (
                  <ProfileCard key={profile.uid} profile={profile} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-surface-300 bg-surface-50 py-20 text-center">
                <div className="mb-4 text-5xl">🔍</div>
                <h3 className="font-display text-lg font-semibold text-surface-700">No professionals found</h3>
                <p className="mt-1 text-sm text-surface-500">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

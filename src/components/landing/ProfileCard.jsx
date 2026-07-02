import { Star, ShieldCheck, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

// Generate a deterministic gradient avatar from a name
function getAvatarGradient(name) {
  const gradients = [
    "from-primary-400 to-primary-600",
    "from-teal-400 to-emerald-600",
    "from-cyan-400 to-blue-600",
    "from-violet-400 to-purple-600",
    "from-rose-400 to-pink-600",
    "from-amber-400 to-orange-600",
    "from-emerald-400 to-teal-600",
    "from-blue-400 to-indigo-600",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function ProfileCard({ profile }) {
  const { t } = useLanguage();
  const gradient = getAvatarGradient(profile.name);
  const initials = getInitials(profile.name);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-surface-200 bg-white shadow-card transition-all duration-300 hover:shadow-hover hover:-translate-y-1 hover:border-primary-200">
      {/* Avatar */}
      <div className="relative flex items-center justify-center bg-surface-50 py-8">
        {profile.imageUrl ? (
          <img
            src={profile.imageUrl}
            alt={profile.name}
            className="h-24 w-24 rounded-full object-cover shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className={`flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${gradient} shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105`}>
            <span className="font-display text-2xl font-bold text-white">{initials}</span>
          </div>
        )}

        {/* Verified Badge */}
        {profile.isVerified && (
          <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5 fill-success/20" />
            {t("card_verified")}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Name & Rating */}
        <div className="mb-3 flex items-start justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-surface-800">{profile.name}</h3>
            {profile.age && (
              <span className="text-xs font-medium text-surface-500">
                {profile.age} {t("profile_years")}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-accent/10 px-2 py-1">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            <span className="text-xs font-bold text-amber-700">{profile.averageRating}</span>
          </div>
        </div>

        {/* Location */}
        <div className="mb-3 flex items-center justify-between gap-2 text-xs text-surface-500">
          <div className="flex items-center gap-1 min-w-0">
            <MapPin className="h-3 w-3 shrink-0 text-surface-400" />
            <span className="truncate">{profile.residentAddress}</span>
          </div>
          {profile.distance !== undefined && profile.distance !== null && (
            <span className="shrink-0 font-semibold text-primary-600">
              {profile.distance} {t("card_distance_away") || "km away"}
            </span>
          )}
        </div>

        {/* Skill Tags */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {(profile.skills || []).slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700"
            >
              {skill}
            </span>
          ))}
          {(profile.skills || []).length > 3 && (
            <span className="rounded-full bg-surface-100 px-2.5 py-1 text-xs font-medium text-surface-500">
              +{(profile.skills || []).length - 3}
            </span>
          )}
        </div>

        {/* Rate */}
        <div className="mb-4 text-sm text-surface-600">
          <span className="font-display text-xl font-bold text-surface-800">₹{profile.monthlyRate?.toLocaleString("en-IN")}</span>
          <span className="text-surface-400">{t("card_per_month")}</span>
        </div>

        {/* CTA */}
        <div className="mt-auto flex gap-2">
          <Link
            to={`/profile/${profile.uid}`}
            className="flex-1 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 no-underline"
          >
            {t("card_view")}
          </Link>
          {profile.phone && (
            <button
              onClick={(e) => {
                e.preventDefault();
                let phone = (profile.phone || "").replace(/[^0-9]/g, "");
                if (phone.length === 10) phone = "91" + phone;
                const msg = encodeURIComponent(`Hello, I found your profile on OnlyMaids. I'd like to enquire about your services.`);
                window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
              }}
              aria-label="Contact on WhatsApp"
              className="flex items-center justify-center rounded-xl bg-emerald-500 px-3 py-2.5 text-white shadow-sm transition-all duration-200 hover:bg-emerald-600 hover:shadow-md hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

import { ShieldCheck, MapPin, Languages, Briefcase, Clock, Calendar } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function getAvatarGradient(name) {
  const gradients = [
    "from-primary-400 to-primary-600",
    "from-teal-400 to-emerald-600",
    "from-cyan-400 to-blue-600",
    "from-violet-400 to-purple-600",
    "from-rose-400 to-pink-600",
    "from-amber-400 to-orange-600",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return gradients[Math.abs(hash) % gradients.length];
}

function getInitials(name) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

export default function ProfileSidebar({ profile }) {
  const { t } = useLanguage();
  const gradient = getAvatarGradient(profile.name);

  return (
    <div className="rounded-2xl border border-surface-200 bg-white p-6 shadow-card">
      {/* Avatar */}
      <div className="flex flex-col items-center text-center">
        {profile.imageUrl ? (
          <img
            src={profile.imageUrl}
            alt={profile.name}
            className="h-28 w-28 rounded-full object-cover shadow-lg ring-4 ring-white"
          />
        ) : (
          <div className={`flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br ${gradient} shadow-lg ring-4 ring-white`}>
            <span className="font-display text-3xl font-bold text-white">{getInitials(profile.name)}</span>
          </div>
        )}
        <h2 className="mt-4 font-display text-2xl font-bold text-surface-800">{profile.name}</h2>

        {profile.isVerified && (
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-4 w-4 fill-success/20" />
            {t("profile_verified_badge")}
          </div>
        )}

        <p className="mt-2 text-sm font-medium text-primary-600">{profile.speciality}</p>
      </div>

      {/* Details */}
      <div className="mt-6 space-y-4 border-t border-surface-100 pt-6">
        {/* Location */}
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-surface-400" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-surface-400">Location</p>
            <p className="text-sm text-surface-700">{profile.residentAddress}</p>
          </div>
        </div>

        {/* Languages */}
        <div className="flex items-start gap-3">
          <Languages className="mt-0.5 h-4 w-4 shrink-0 text-surface-400" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-surface-400">{t("profile_languages")}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {(profile.languages || []).map((lang) => (
                <span key={lang} className="rounded-full bg-surface-100 px-2.5 py-1 text-xs font-medium text-surface-600">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="flex items-start gap-3">
          <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-surface-400" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-surface-400">{t("profile_skills")}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {(profile.skills || []).map((skill) => (
                <span key={skill} className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Rate */}
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-surface-400" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-surface-400">{t("profile_work_pref")}</p>
            <p className="text-sm font-semibold text-surface-800">
              ₹{profile.monthlyRate?.toLocaleString("en-IN")}<span className="font-normal text-surface-500">/month</span>
            </p>
          </div>
        </div>

        {/* Age */}
        {profile.age && (
          <div className="flex items-start gap-3">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-surface-400" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-surface-400">{t("profile_age")}</p>
              <p className="text-sm font-semibold text-surface-800">
                {profile.age} {t("profile_years")}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-6 space-y-3">
        <button
          onClick={() => {
            let phone = (profile.phone || "").replace(/[^0-9]/g, "");
            if (phone.length === 10) phone = "91" + phone;
            const message = encodeURIComponent(
              "Hello, I found your profile on OnlyMaids and want to discuss booking your services."
            );
            window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
          }}
          className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
        >
          {t("profile_book")}
        </button>
        <button
          onClick={() => {
            let phone = (profile.phone || "").replace(/[^0-9]/g, "");
            if (phone.length === 10) phone = "91" + phone;
            const message = encodeURIComponent(
              "Hi, I saw your profile on OnlyMaids. I'd like to get in touch."
            );
            window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
          }}
          className="w-full rounded-xl border border-surface-200 py-3 text-sm font-medium text-surface-600 transition-all hover:bg-surface-50"
        >
          {t("profile_contact")}
        </button>
      </div>
    </div>
  );
}

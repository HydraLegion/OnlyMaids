import { MapPin, Languages, Info, Check, Loader2 } from "lucide-react";
import { useState } from "react";

const AVAILABLE_LANGUAGES = ["Hindi", "English", "Chhattisgarhi", "Gujarati", "Marathi", "Bengali", "Tamil", "Telugu", "Urdu", "Gondi"];

export default function Step2Demographics({ data, onChange, t }) {
  const [showPrivacyTip, setShowPrivacyTip] = useState(false);
  const [locLoading, setLocLoading] = useState(false);

  const getCoordinates = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onChange({
          ...data,
          location: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
        });
        setLocLoading(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Unable to retrieve location. Please check your browser permissions.");
        setLocLoading(false);
      }
    );
  };

  const toggleLang = (lang) => {
    const current = data.languages || [];
    const updated = current.includes(lang)
      ? current.filter((l) => l !== lang)
      : [...current, lang];
    onChange({ ...data, languages: updated });
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* Address */}
      <div>
        <label htmlFor="reg-address" className="mb-1.5 block text-sm font-semibold text-surface-700">
          <MapPin className="mr-1 inline h-4 w-4 text-primary-500" />
          {t("reg_address")}
        </label>
        <textarea
          id="reg-address"
          rows={3}
          value={data.address || ""}
          onChange={(e) => onChange({ ...data, address: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none resize-none"
          placeholder="e.g. Sector 12, Bhilai, Chhattisgarh 490006"
        />

        {/* Geolocation Coordinates Pinning */}
        <div className="mt-2.5">
          <button
            type="button"
            onClick={getCoordinates}
            disabled={locLoading}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold shadow-sm transition-all duration-200 ${
              data.location
                ? "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                : "border-surface-200 bg-surface-50 text-surface-600 hover:border-primary-300 hover:bg-primary-50"
            }`}
          >
            {locLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-primary-500" />
                <span>Locating...</span>
              </>
            ) : data.location ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 font-bold" />
                <span>
                  {t("reg_location_pinned") || "Location Pinned"} ({data.location.lat.toFixed(4)}, {data.location.lng.toFixed(4)})
                </span>
              </>
            ) : (
              <>
                <MapPin className="h-3.5 w-3.5 text-primary-500" />
                <span>{t("reg_get_location") || "Pin My Location"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Languages */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-surface-700">
          <Languages className="mr-1 inline h-4 w-4 text-primary-500" />
          {t("reg_languages")}
        </label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_LANGUAGES.map((lang) => {
            const isSelected = (data.languages || []).includes(lang);
            return (
              <button
                key={lang}
                type="button"
                onClick={() => toggleLang(lang)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? "border-primary-400 bg-primary-500 text-white shadow-sm"
                    : "border-surface-200 bg-white text-surface-600 hover:border-primary-300 hover:bg-primary-50"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Religion */}
      <div>
        <label htmlFor="reg-religion" className="mb-1.5 block text-sm font-semibold text-surface-700">
          {t("reg_religion")}
        </label>
        <input
          id="reg-religion"
          type="text"
          value={data.religion || ""}
          onChange={(e) => onChange({ ...data, religion: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          placeholder="e.g. Hindu, Islam, Christian, Sikh"
        />
      </div>

      {/* Caste */}
      <div>
        <div className="mb-1.5 flex items-center gap-2">
          <label htmlFor="reg-caste" className="block text-sm font-semibold text-surface-700">
            {t("reg_caste")}
          </label>
          <button
            type="button"
            onClick={() => setShowPrivacyTip(!showPrivacyTip)}
            className="text-surface-400 hover:text-primary-500 transition-colors"
            aria-label="Privacy information"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
        {showPrivacyTip && (
          <p className="mb-2 rounded-lg bg-info/10 px-3 py-2 text-xs text-blue-700 animate-fade-in-up">
            This information is optional and kept strictly confidential. It is used only for government reporting and ensuring equitable opportunities.
          </p>
        )}
        <input
          id="reg-caste"
          type="text"
          value={data.caste || ""}
          onChange={(e) => onChange({ ...data, caste: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          placeholder="Optional"
        />
      </div>

      {/* Age */}
      <div>
        <label htmlFor="reg-age" className="mb-1.5 block text-sm font-semibold text-surface-700">
          {t("reg_age") || "Age"}
        </label>
        <input
          id="reg-age"
          type="number"
          min="18"
          max="100"
          value={data.age || ""}
          onChange={(e) => onChange({ ...data, age: e.target.value })}
          className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-800 shadow-sm transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          placeholder="e.g. 28"
        />
      </div>
    </div>
  );
}

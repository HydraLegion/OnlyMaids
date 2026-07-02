import { useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const RADIUS_OPTIONS = [2, 3, 5, 10];

export default function SearchBar({ onSearch, onRadiusChange }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [radius, setRadius] = useState(5);
  const [radiusOpen, setRadiusOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto max-w-3xl"
      id="search-bar"
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-surface-200 bg-white p-2 shadow-card transition-shadow duration-300 hover:shadow-hover sm:flex-row sm:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              onSearch?.(e.target.value);
            }}
            placeholder={t("search_placeholder")}
            className="w-full rounded-xl border-0 bg-surface-50 py-3 pl-11 pr-4 text-sm text-surface-800 placeholder:text-surface-400 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-200"
            aria-label="Search professionals"
          />
        </div>

        {/* Radius Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setRadiusOpen(!radiusOpen)}
            className="flex w-full items-center gap-2 rounded-xl border border-surface-200 bg-surface-50 px-4 py-3 text-sm font-medium text-surface-600 transition-all duration-200 hover:bg-surface-100 sm:w-auto"
            aria-label="Select search radius"
          >
            <MapPin className="h-4 w-4 text-primary-500" />
            <span>{t("search_radius")} {radius} {t("search_radius_km")}</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${radiusOpen ? "rotate-180" : ""}`} />
          </button>

          {radiusOpen && (
            <div className="absolute right-0 z-10 mt-2 w-full animate-scale-in rounded-xl border border-surface-200 bg-white py-1 shadow-lg sm:w-48">
              {RADIUS_OPTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRadius(r);
                    setRadiusOpen(false);
                    onRadiusChange?.(r);
                  }}
                  className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors ${
                    radius === r
                      ? "bg-primary-50 font-semibold text-primary-700"
                      : "text-surface-600 hover:bg-surface-50"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {r} {t("search_radius_km")}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
        >
          <Search className="mx-auto h-5 w-5 sm:hidden" />
          <span className="hidden sm:inline">{t("hero_cta")}</span>
        </button>
      </div>
    </form>
  );
}

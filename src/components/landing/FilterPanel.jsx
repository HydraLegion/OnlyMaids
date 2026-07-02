import { useState } from "react";
import { SlidersHorizontal, Star, X, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const SKILL_OPTIONS = [
  { key: "skill_sweeping",    label: "Sweeping" },
  { key: "skill_mopping",     label: "Mopping" },
  { key: "skill_utensils",    label: "Utensils" },
  { key: "skill_washing",     label: "Washing Clothes" },
  { key: "skill_cooking",     label: "Cooking" },
  { key: "skill_childcare",   label: "Child Care" },
  { key: "skill_eldercare",   label: "Elder Care" },
  { key: "skill_deepcleaning",label: "Deep Cleaning" },
];

const RATING_OPTIONS = [4.5, 4.0, 3.5, 3.0];

export default function FilterPanel({ filters, onFilterChange }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSkill = (label) => {
    const current = filters.skills || [];
    const updated = current.includes(label)
      ? current.filter((s) => s !== label)
      : [...current, label];
    onFilterChange({ ...filters, skills: updated });
  };

  return (
    <div className="rounded-2xl border border-surface-200 bg-white shadow-card">
      {/* Toggle Header (mobile) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-5 py-4 text-left lg:hidden"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-surface-800">
          <SlidersHorizontal className="h-4 w-4 text-primary-500" />
          {t("filter_title")}
        </div>
        {isOpen ? <ChevronUp className="h-4 w-4 text-surface-400" /> : <ChevronDown className="h-4 w-4 text-surface-400" />}
      </button>

      {/* Filter Content */}
      <div className={`space-y-6 px-5 pb-5 ${isOpen ? "block" : "hidden"} lg:block lg:pt-5`}>
        {/* Distance */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-surface-500">
            {t("filter_distance")}
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={filters.distance || 5}
            onChange={(e) => onFilterChange({ ...filters, distance: Number(e.target.value) })}
            className="w-full accent-primary-500"
          />
          <div className="mt-1 flex justify-between text-xs text-surface-400">
            <span>1 km</span>
            <span className="font-semibold text-primary-600">{filters.distance || 5} km</span>
            <span>15 km</span>
          </div>
        </div>

        {/* Rating */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-surface-500">
            {t("filter_rating")}
          </label>
          <div className="flex flex-wrap gap-2">
            {RATING_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => onFilterChange({ ...filters, rating: filters.rating === r ? null : r })}
                className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                  filters.rating === r
                    ? "border-accent bg-accent/10 text-amber-700"
                    : "border-surface-200 text-surface-600 hover:border-primary-300"
                }`}
              >
                <Star className={`h-3 w-3 ${filters.rating === r ? "fill-accent text-accent" : "text-surface-400"}`} />
                {r}+
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-surface-500">
            {t("filter_skills")}
          </label>
          <div className="flex flex-wrap gap-2">
            {SKILL_OPTIONS.map(({ key, label }) => {
              const isSelected = (filters.skills || []).includes(label);
              return (
                <button
                  key={key}
                  onClick={() => toggleSkill(label)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                    isSelected
                      ? "border-primary-400 bg-primary-50 text-primary-700"
                      : "border-surface-200 text-surface-600 hover:border-primary-300"
                  }`}
                >
                  {t(key)}
                  {isSelected && <X className="ml-1 inline h-3 w-3" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-surface-500">
            {t("filter_budget")} (₹)
          </label>
          <input
            type="range"
            min="2000"
            max="20000"
            step="500"
            value={filters.budget || 10000}
            onChange={(e) => onFilterChange({ ...filters, budget: Number(e.target.value) })}
            className="w-full accent-primary-500"
          />
          <div className="mt-1 flex justify-between text-xs text-surface-400">
            <span>₹2,000</span>
            <span className="font-semibold text-primary-600">₹{(filters.budget || 10000).toLocaleString("en-IN")}</span>
            <span>₹20,000</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onFilterChange({ distance: 5, rating: null, skills: [], budget: 10000 })}
            className="flex-1 rounded-lg border border-surface-200 px-4 py-2 text-xs font-medium text-surface-600 transition-colors hover:bg-surface-50"
          >
            {t("filter_clear")}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="flex-1 rounded-lg bg-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-700 hover:shadow-md"
          >
            {t("filter_apply")}
          </button>
        </div>
      </div>
    </div>
  );
}

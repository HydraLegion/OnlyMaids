import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";

const SKILLS = [
  { key: "sweeping", icon: "🧹", label: "Sweeping" },
  { key: "mopping", icon: "🪣", label: "Mopping" },
  { key: "utensils", icon: "🍽️", label: "Utensils" },
  { key: "washing", icon: "👕", label: "Washing Clothes" },
  { key: "cooking", icon: "🍳", label: "Cooking" },
  { key: "childcare", icon: "👶", label: "Child Care" },
  { key: "eldercare", icon: "🧓", label: "Elder Care" },
  { key: "deepcleaning", icon: "✨", label: "Deep Cleaning" },
];

const SPECIALITIES = [
  "General Housekeeping",
  "North Indian Cuisine",
  "South Indian Cuisine",
  "Multi-Cuisine Cooking",
  "Deep Cleaning Specialist",
  "Child Care & Nutrition",
  "Elder Care & Physiotherapy",
  "Laundry & Fabric Care",
];

export default function Step3Skills({ data, onChange, t }) {
  const [specOpen, setSpecOpen] = useState(false);

  const toggleSkill = (label) => {
    const current = data.skills || [];
    const updated = current.includes(label)
      ? current.filter((s) => s !== label)
      : [...current, label];
    onChange({ ...data, skills: updated });
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      {/* Skills */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-surface-700">
          {t("reg_skills")}
        </label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SKILLS.map((skill) => {
            const isSelected = (data.skills || []).includes(skill.label);
            return (
              <button
                key={skill.key}
                type="button"
                onClick={() => toggleSkill(skill.label)}
                className={`group relative flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition-all duration-200 ${
                  isSelected
                    ? "border-primary-400 bg-primary-50 shadow-sm"
                    : "border-surface-200 bg-white hover:border-primary-200 hover:shadow-sm"
                }`}
              >
                {/* Checkmark */}
                {isSelected && (
                  <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 animate-scale-in">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}

                <span className="text-2xl">{skill.icon}</span>
                <span className={`text-xs font-medium ${isSelected ? "text-primary-700" : "text-surface-600"}`}>
                  {skill.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Speciality */}
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-surface-700">
          {t("reg_speciality")}
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setSpecOpen(!specOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-left shadow-sm transition-all duration-200 hover:border-primary-300"
          >
            <span className={data.speciality ? "text-surface-800" : "text-surface-400"}>
              {data.speciality || "Select a speciality..."}
            </span>
            <ChevronDown className={`h-4 w-4 text-surface-400 transition-transform ${specOpen ? "rotate-180" : ""}`} />
          </button>

          {specOpen && (
            <div className="absolute z-10 mt-2 w-full animate-scale-in rounded-xl border border-surface-200 bg-white py-1 shadow-lg">
              {SPECIALITIES.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => {
                    onChange({ ...data, speciality: spec });
                    setSpecOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                    data.speciality === spec
                      ? "bg-primary-50 font-semibold text-primary-700"
                      : "text-surface-600 hover:bg-surface-50"
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expected Monthly Salary */}
      <div>
        <label htmlFor="reg-rate" className="mb-1.5 block text-sm font-semibold text-surface-700">
          {t("reg_price") || "Expected Monthly Salary (₹)"}
        </label>
        <div className="relative rounded-xl shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <span className="text-surface-500 sm:text-sm">₹</span>
          </div>
          <input
            id="reg-rate"
            type="number"
            min="0"
            value={data.monthlyRate || ""}
            onChange={(e) => onChange({ ...data, monthlyRate: e.target.value })}
            className="w-full rounded-xl border border-surface-200 bg-white py-3 pl-8 pr-16 text-sm text-surface-800 transition-all duration-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
            placeholder="e.g. 8000"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <span className="text-surface-500 sm:text-sm">/month</span>
          </div>
        </div>
      </div>
    </div>
  );
}

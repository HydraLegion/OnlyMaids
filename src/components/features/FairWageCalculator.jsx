import { useState, useEffect, useRef } from "react";
import { Calculator, Home, CheckSquare, Clock, IndianRupee } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const HOUSE_SIZES = [
  { label: "1 BHK", base: 3000 },
  { label: "2 BHK", base: 4500 },
  { label: "3 BHK", base: 6500 },
  { label: "4 BHK", base: 8500 },
];

const TASKS = [
  { key: "sweeping", label: "Sweeping & Mopping", rate: 800 },
  { key: "utensils", label: "Utensils / Dishes", rate: 600 },
  { key: "cooking", label: "Cooking", rate: 1500 },
  { key: "washing", label: "Washing Clothes", rate: 700 },
  { key: "childcare", label: "Child Care", rate: 2000 },
  { key: "eldercare", label: "Elder Care", rate: 2500 },
  { key: "deepcleaning", label: "Deep Cleaning", rate: 1000 },
];

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    const duration = 400;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    prevRef.current = value;
  }, [value]);

  return <span className="animate-count-up">₹{display.toLocaleString("en-IN")}</span>;
}

export default function FairWageCalculator() {
  const { t } = useLanguage();
  const [houseSize, setHouseSize] = useState(1);
  const [selectedTasks, setSelectedTasks] = useState(["sweeping"]);
  const [hoursPerDay, setHoursPerDay] = useState(2);

  const toggleTask = (key) => {
    setSelectedTasks((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  // Calculate wage
  const baseRate = HOUSE_SIZES[houseSize].base;
  const taskRate = TASKS.filter((t) => selectedTasks.includes(t.key)).reduce((sum, t) => sum + t.rate, 0);
  const hourMultiplier = hoursPerDay <= 2 ? 1 : 1 + (hoursPerDay - 2) * 0.15;
  const totalWage = Math.round((baseRate + taskRate) * hourMultiplier);

  return (
    <div className="rounded-2xl border border-surface-200 bg-white shadow-card overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-5">
        <div className="flex items-center gap-3">
          <Calculator className="h-6 w-6 text-primary-100" />
          <div>
            <h3 className="font-display text-lg font-bold text-white">{t("wage_title")}</h3>
            <p className="text-sm text-primary-200">{t("wage_subtitle")}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6">
        {/* House Size */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-surface-700">
            <Home className="h-4 w-4 text-primary-500" />
            {t("wage_house_size")}
          </label>
          <div className="grid grid-cols-4 gap-2">
            {HOUSE_SIZES.map((size, i) => (
              <button
                key={size.label}
                onClick={() => setHouseSize(i)}
                className={`rounded-xl border-2 py-3 text-center text-sm font-semibold transition-all duration-200 ${
                  houseSize === i
                    ? "border-primary-500 bg-primary-50 text-primary-700 shadow-sm"
                    : "border-surface-200 text-surface-600 hover:border-primary-200"
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-surface-700">
            <CheckSquare className="h-4 w-4 text-primary-500" />
            {t("wage_tasks")}
          </label>
          <div className="space-y-2">
            {TASKS.map((task) => {
              const isChecked = selectedTasks.includes(task.key);
              return (
                <label
                  key={task.key}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-200 ${
                    isChecked
                      ? "border-primary-300 bg-primary-50"
                      : "border-surface-200 hover:border-primary-200"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleTask(task.key)}
                    className="h-4 w-4 rounded border-surface-300 text-primary-500 accent-primary-500"
                  />
                  <span className={`flex-1 text-sm ${isChecked ? "font-medium text-primary-700" : "text-surface-600"}`}>
                    {task.label}
                  </span>
                  <span className="text-xs text-surface-400">+₹{task.rate.toLocaleString("en-IN")}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Hours */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-surface-700">
            <Clock className="h-4 w-4 text-primary-500" />
            {t("wage_hours")}: <span className="text-primary-600">{hoursPerDay}h</span>
          </label>
          <input
            type="range"
            min="1"
            max="8"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            className="w-full accent-primary-500"
          />
          <div className="mt-1 flex justify-between text-xs text-surface-400">
            <span>1 hour</span>
            <span>8 hours</span>
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-6 text-center">
          <p className="text-sm font-medium text-primary-600">{t("wage_result")}</p>
          <div className="mt-2 flex items-center justify-center gap-1">
            <IndianRupee className="h-8 w-8 text-primary-700" />
            <span className="font-display text-4xl font-extrabold text-primary-800">
              <AnimatedNumber value={totalWage} />
            </span>
          </div>
          <p className="mt-1 text-xs text-primary-500">/month</p>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-surface-400">
          {t("wage_disclaimer")}
        </p>
      </div>
    </div>
  );
}

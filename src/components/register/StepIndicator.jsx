import { Check } from "lucide-react";

const STEPS = ["reg_step1", "reg_step2", "reg_step3", "reg_step4"];

export default function StepIndicator({ currentStep, t }) {
  return (
    <div className="flex items-center justify-center gap-0" role="navigation" aria-label="Registration steps">
      {STEPS.map((stepKey, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <div key={stepKey} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300 ${
                  isCompleted
                    ? "border-primary-500 bg-primary-500 text-white"
                    : isActive
                    ? "border-primary-500 bg-primary-50 text-primary-600 shadow-glow"
                    : "border-surface-300 bg-white text-surface-400"
                }`}
                aria-current={isActive ? "step" : undefined}
              >
                {isCompleted ? <Check className="h-5 w-5" /> : stepNum}
              </div>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  isActive ? "text-primary-700" : isCompleted ? "text-primary-600" : "text-surface-400"
                }`}
              >
                {t(stepKey)}
              </span>
            </div>

            {/* Connector Line */}
            {index < STEPS.length - 1 && (
              <div
                className={`mx-2 h-0.5 w-8 rounded-full transition-colors duration-300 sm:mx-4 sm:w-16 ${
                  isCompleted ? "bg-primary-500" : "bg-surface-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

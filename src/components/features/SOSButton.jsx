import { useState } from "react";
import { AlertTriangle, Phone, X, Shield } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function SOSButton() {
  const { t } = useLanguage();
  const [activated, setActivated] = useState(false);

  if (activated) {
    return (
      <div className="animate-scale-in fixed inset-0 z-50 flex items-center justify-center bg-danger/95 p-4 backdrop-blur-sm lg:relative lg:inset-auto lg:bg-transparent lg:p-0">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl lg:border lg:border-danger/20">
          {/* Header */}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-danger">
              <AlertTriangle className="h-6 w-6" />
              <span className="font-display text-lg font-bold">{t("sos_activated")}</span>
            </div>
            <button
              onClick={() => setActivated(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-surface-400 hover:bg-surface-100"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mb-6 text-sm text-surface-600">{t("sos_activated_sub")}</p>

          {/* Helplines */}
          <div className="space-y-3">
            <a
              href="tel:181"
              className="flex items-center gap-3 rounded-xl border border-surface-200 bg-surface-50 p-4 text-sm font-medium text-surface-800 no-underline transition-colors hover:bg-primary-50 hover:border-primary-200"
            >
              <Phone className="h-5 w-5 text-primary-500" />
              {t("sos_helpline")}
            </a>
            <a
              href="tel:100"
              className="flex items-center gap-3 rounded-xl border border-surface-200 bg-surface-50 p-4 text-sm font-medium text-surface-800 no-underline transition-colors hover:bg-primary-50 hover:border-primary-200"
            >
              <Phone className="h-5 w-5 text-primary-500" />
              {t("sos_police")}
            </a>
          </div>

          {/* Cancel */}
          <button
            onClick={() => setActivated(false)}
            className="mt-4 w-full rounded-xl border border-surface-200 py-3 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50"
          >
            {t("sos_cancel")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-danger/20 bg-danger/5 p-5">
      <div className="mb-3 flex items-center gap-2">
        <Shield className="h-5 w-5 text-danger" />
        <h4 className="font-display text-sm font-bold text-surface-800">{t("sos_title")}</h4>
      </div>
      <p className="mb-4 text-xs text-surface-500">{t("sos_subtitle")}</p>
      <button
        onClick={() => setActivated(true)}
        className="animate-pulse-ring w-full rounded-xl bg-danger py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:bg-danger-dark hover:shadow-xl"
        aria-label="Emergency SOS button"
        id="sos-emergency-button"
      >
        🆘 {t("sos_button")}
      </button>
    </div>
  );
}

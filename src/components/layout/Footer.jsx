import { Heart } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-surface-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center">
              <img src="/logo.svg" alt="OnlyMaids Logo" className="h-8 w-auto" />
            </div>
            <p className="max-w-sm text-sm text-surface-500">{t("footer_tagline")}</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-surface-500">
            <a href="#" className="transition-colors hover:text-primary-600 no-underline text-surface-500">
              {t("footer_privacy")}
            </a>
            <a href="#" className="transition-colors hover:text-primary-600 no-underline text-surface-500">
              {t("footer_terms")}
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-1.5 border-t border-surface-100 pt-6 text-xs text-surface-400">
          <span>© {new Date().getFullYear()} OnlyMaids.</span>
          <span>{t("footer_rights")}</span>
          <span className="ml-1">Made with</span>
          <Heart className="h-3 w-3 fill-danger text-danger" />
          <span>in India</span>
        </div>
      </div>
    </footer>
  );
}

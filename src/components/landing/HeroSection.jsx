import { useLanguage } from "../../context/LanguageContext";
import { ArrowDown, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-surface-900 px-4 py-20 sm:py-28 lg:py-36">
      {/* Animated Background Blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-blob absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="animate-blob absolute top-1/3 right-0 h-96 w-96 rounded-full bg-primary-400/15 blur-3xl" style={{ animationDelay: "2s" }} />
        <div className="animate-blob absolute -bottom-10 left-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl" style={{ animationDelay: "4s" }} />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-primary-400/20 bg-primary-500/10 px-4 py-2 text-sm text-primary-200">
          <Sparkles className="h-4 w-4" />
          <span>Empowering Domestic Professionals Across India</span>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: "100ms" }}>
          {t("hero_headline")}
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-100/80 sm:text-xl" style={{ animationDelay: "200ms" }}>
          {t("hero_subtitle")}
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "300ms" }}>
          <a
            href="#professionals"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 no-underline"
          >
            {t("hero_cta")}
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-xl border border-primary-400/30 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-primary-400/50 no-underline"
          >
            {t("hero_cta_register")}
          </Link>
        </div>

        {/* Trust Pillars */}
        <div className="animate-fade-in-up mt-14 flex flex-wrap items-center justify-center gap-4" style={{ animationDelay: "400ms" }}>
          {[
            { icon: "✅", text: "ID-Verified Professionals" },
            { icon: "📍", text: "Near Your Location" },
            { icon: "💬", text: "WhatsApp Direct Contact" },
          ].map((pill) => (
            <div key={pill.text} className="flex items-center gap-2 rounded-full border border-primary-400/20 bg-white/5 px-4 py-2 text-sm text-primary-100 backdrop-blur-sm">
              <span>{pill.icon}</span>
              <span>{pill.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

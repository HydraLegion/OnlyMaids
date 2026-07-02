import { useLanguage } from "../context/LanguageContext";
import FairWageCalculator from "../components/features/FairWageCalculator";
import { Scale, Heart, Users } from "lucide-react";

export default function FairWages() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg">
          <Scale className="h-7 w-7 text-white" />
        </div>
        <h1 className="font-display text-3xl font-bold text-surface-800 sm:text-4xl">
          {t("wage_title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-surface-500">
          {t("wage_subtitle")}
        </p>
      </div>

      {/* Calculator */}
      <div className="mx-auto max-w-xl">
        <FairWageCalculator />
      </div>

      {/* Info Cards */}
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          {
            icon: Scale,
            title: "Fair Standards",
            desc: "Our calculations follow government-recommended minimum wage guidelines for domestic workers.",
          },
          {
            icon: Heart,
            title: "Dignity First",
            desc: "Every worker deserves fair compensation. We advocate for wages that respect their skill and time.",
          },
          {
            icon: Users,
            title: "Community Driven",
            desc: "Wage recommendations are refined based on real data from our community of professionals and families.",
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl border border-surface-200 bg-white p-6 shadow-card text-center">
            <card.icon className="mx-auto mb-3 h-8 w-8 text-primary-500" />
            <h3 className="font-display text-sm font-bold text-surface-800">{card.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-surface-500">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

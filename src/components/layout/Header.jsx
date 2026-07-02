import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, ChevronDown, Shield } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const { t, language, setLanguage, LANGUAGE_OPTIONS } = useLanguage();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const location = useLocation();

  // Close language dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navLinks = [
    { to: "/", label: t("nav_home") },
    { to: "/register", label: t("nav_register") },
    { to: "/wages", label: t("nav_wages") },
  ];

  // Add admin link if authenticated
  if (user) {
    navLinks.push({ to: "/admin", label: "Admin", isAdmin: true });
  }

  const isActive = (path) => location.pathname === path;

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === language);

  return (
    <header className="sticky top-0 z-50 glass shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center no-underline"
            aria-label="OnlyMaids Home"
          >
            <img src="/logo.svg" alt="OnlyMaids Logo" className="h-10 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium no-underline transition-all duration-200 ${
                  isActive(link.to)
                    ? link.isAdmin
                      ? "bg-violet-50 text-violet-700"
                      : "bg-primary-50 text-primary-700"
                    : link.isAdmin
                    ? "text-violet-600 hover:bg-violet-50 hover:text-violet-700"
                    : "text-surface-600 hover:bg-surface-100 hover:text-surface-800"
                }`}
              >
                {link.isAdmin && <Shield className="h-3.5 w-3.5" />}
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Admin Login Link (when not authenticated) */}
            {!user && (
              <Link
                to="/admin/login"
                className="hidden items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-surface-400 no-underline transition-colors hover:text-primary-600 sm:flex"
                aria-label="Admin login"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </Link>
            )}

            {/* Language Switcher */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 rounded-lg border border-surface-200 bg-white px-3 py-2 text-sm font-medium text-surface-700 shadow-sm transition-all duration-200 hover:border-primary-300 hover:shadow-md"
                aria-label={t("nav_language")}
                aria-expanded={langOpen}
                id="language-switcher"
              >
                <Globe className="h-4 w-4 text-primary-500" />
                <span className="hidden sm:inline">{currentLang?.flag} {currentLang?.label}</span>
                <span className="sm:hidden">{currentLang?.flag}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-44 animate-scale-in rounded-xl border border-surface-200 bg-white py-1 shadow-lg">
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => {
                        setLanguage(opt.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-sm transition-colors ${
                        language === opt.code
                          ? "bg-primary-50 font-semibold text-primary-700"
                          : "text-surface-600 hover:bg-surface-50"
                      }`}
                    >
                      <span className="text-base">{opt.flag}</span>
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-surface-600 hover:bg-surface-100 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="animate-fade-in-up border-t border-surface-200 bg-white md:hidden">
          <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium no-underline transition-colors ${
                  isActive(link.to)
                    ? link.isAdmin
                      ? "bg-violet-50 text-violet-700"
                      : "bg-primary-50 text-primary-700"
                    : "text-surface-600 hover:bg-surface-50"
                }`}
              >
                {link.isAdmin && <Shield className="h-3.5 w-3.5" />}
                {link.label}
              </Link>
            ))}
            {!user && (
              <Link
                to="/admin/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-surface-400 no-underline hover:bg-surface-50"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

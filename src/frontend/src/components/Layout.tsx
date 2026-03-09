import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import { CheckCircle2, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { to: "/", label: "Home", ocid: "nav.home.link" },
  { to: "/services", label: "Services", ocid: "nav.services.link" },
  { to: "/about", label: "About", ocid: "nav.about.link" },
  { to: "/faq", label: "FAQ", ocid: "nav.faq.link" },
  { to: "/contact", label: "Contact", ocid: "nav.contact.link" },
] as const;

const SERVICE_AREAS = [
  { name: "Melbourne CBD", slug: "melbourne-cbd" },
  { name: "Southbank", slug: "southbank" },
  { name: "St Kilda", slug: "st-kilda" },
  { name: "Richmond", slug: "richmond" },
  { name: "Fitzroy", slug: "fitzroy" },
  { name: "Carlton", slug: "carlton" },
  { name: "South Yarra", slug: "south-yarra" },
  { name: "Prahran", slug: "prahran" },
  { name: "Toorak", slug: "toorak" },
  { name: "Brunswick", slug: "brunswick" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
              data-ocid="nav.home.link"
            >
              <img
                src="/assets/generated/logo-transparent.dim_300x100.png"
                alt="Tru Bond Back Cleaning Melbourne logo"
                className="h-10 w-auto"
                loading="eager"
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.to ||
                  (link.to !== "/" && pathname.startsWith(link.to));
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-ocid={link.ocid}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "text-teal-600 bg-teal-50 font-semibold"
                        : "text-gray-700 hover:text-teal-600 hover:bg-teal-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 transition-colors"
                aria-label="Call or WhatsApp Tru Bond Back Cleaning Melbourne"
              >
                <Phone className="h-4 w-4" />
                0488 841 883
              </a>
              <Button
                asChild
                size="sm"
                className="hidden md:inline-flex bg-teal-600 hover:bg-teal-700 text-white font-semibold"
                data-ocid="nav.cta.primary_button"
              >
                <Link to="/contact">Get Free Quote</Link>
              </Button>
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-md text-gray-700 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden border-t border-teal-100 py-3 bg-white">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.to ||
                  (link.to !== "/" && pathname.startsWith(link.to));
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    data-ocid={link.ocid}
                    className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "text-teal-600 bg-teal-50 font-semibold"
                        : "text-gray-700 hover:text-teal-600 hover:bg-teal-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 px-4 pb-1 flex flex-col gap-2">
                <a
                  href="https://wa.me/61488841883"
                  className="flex items-center gap-2 text-sm font-semibold text-teal-700"
                >
                  <Phone className="h-4 w-4" />
                  0488 841 883
                </a>
                <Button
                  asChild
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold"
                  data-ocid="nav.mobile.cta.primary_button"
                >
                  <Link to="/contact">Get Free Quote</Link>
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* ── Main content ── */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* ── Footer ── */}
      <footer className="bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-7 w-7 text-teal-300" />
                <span className="font-display font-bold text-xl text-white">
                  Tru Bond Cleaning
                </span>
              </div>
              <p className="text-teal-200 text-sm leading-relaxed mb-4">
                Melbourne's most trusted bond back cleaning specialists. We help
                renters get their full bond back — guaranteed.
              </p>
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
                aria-label="Chat with Tru Bond Cleaning on WhatsApp"
              >
                <svg
                  role="img"
                  aria-label="WhatsApp"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <title>WhatsApp</title>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display font-bold text-white mb-4 text-base">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-teal-200 hover:text-white transition-colors"
                      data-ocid={link.ocid}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/contact"
                    className="text-teal-200 hover:text-white transition-colors"
                  >
                    Get Free Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display font-bold text-white mb-4 text-base">
                Our Services
              </h3>
              <ul className="space-y-2 text-sm">
                {[
                  "End of Lease Cleaning",
                  "Carpet Steam Cleaning",
                  "Oven & Kitchen Deep Clean",
                  "Bathroom & Toilet Cleaning",
                  "Window Cleaning",
                  "Pressure Washing",
                ].map((s) => (
                  <li key={s}>
                    <Link
                      to="/services"
                      className="text-teal-200 hover:text-white transition-colors"
                    >
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Areas */}
            <div>
              <h3 className="font-display font-bold text-white mb-4 text-base">
                Service Areas
              </h3>
              <ul className="space-y-1 text-sm">
                {SERVICE_AREAS.map((area) => (
                  <li key={area.slug} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                    <Link
                      to="/suburbs/$slug"
                      params={{ slug: area.slug }}
                      className="text-teal-200 hover:text-white transition-colors"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-teal-700/50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-teal-300">
            <p>
              © {new Date().getFullYear()} Tru Bond Back Cleaning Melbourne. All
              rights reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-200 hover:text-white transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp button ── */}
      <a
        href="https://wa.me/61488841883"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.float.button"
        className="whatsapp-btn fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full text-white"
        aria-label="Chat with us on WhatsApp — 0488 841 883"
      >
        <svg
          role="img"
          aria-label="WhatsApp"
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current"
        >
          <title>WhatsApp</title>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}

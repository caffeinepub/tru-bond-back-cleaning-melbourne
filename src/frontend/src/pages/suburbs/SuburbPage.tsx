import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Home, Phone } from "lucide-react";
import { useEffect } from "react";
import type { SuburbData } from "./suburbData";

interface SuburbPageProps {
  suburb: SuburbData;
}

export default function SuburbPage({ suburb }: SuburbPageProps) {
  // Set document title
  useEffect(() => {
    document.title = suburb.title;
  }, [suburb.title]);

  // Set meta description and canonical link
  useEffect(() => {
    const canonical = `${window.location.origin}/suburbs/${suburb.slug}`;

    // Meta description
    let descMeta = document.querySelector(
      'meta[name="description"]',
    ) as HTMLMetaElement | null;
    if (!descMeta) {
      descMeta = document.createElement("meta");
      descMeta.setAttribute("name", "description");
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute("content", suburb.metaDescription);

    // OG title
    let ogTitle = document.querySelector(
      'meta[property="og:title"]',
    ) as HTMLMetaElement | null;
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", suburb.title);

    // OG description
    let ogDesc = document.querySelector(
      'meta[property="og:description"]',
    ) as HTMLMetaElement | null;
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute("content", suburb.metaDescription);

    // Canonical
    let canonicalEl = document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonical);

    return () => {
      // Reset to defaults on unmount
      if (descMeta) descMeta.setAttribute("content", "");
      if (ogTitle) ogTitle.setAttribute("content", "");
      if (ogDesc) ogDesc.setAttribute("content", "");
    };
  }, [suburb.slug, suburb.metaDescription, suburb.title]);

  // JSON-LD LocalBusiness schema
  useEffect(() => {
    const scriptId = `suburb-jsonld-${suburb.slug}`;
    let existing = document.getElementById(scriptId);
    if (!existing) {
      existing = document.createElement("script");
      existing.id = scriptId;
      existing.setAttribute("type", "application/ld+json");
      document.head.appendChild(existing);
    }
    existing.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Tru Bond Back Cleaning Melbourne",
      url: "https://trubondcleaningbrisbane.com",
      telephone: "+61488841883",
      description: suburb.metaDescription,
      areaServed: {
        "@type": "City",
        name: suburb.name,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: suburb.name,
        addressRegion: "VIC",
        addressCountry: "AU",
      },
      priceRange: "$$",
      serviceType: "Bond Back Cleaning",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Bond Cleaning ${suburb.name}`,
      },
    });
    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [suburb.slug, suburb.name, suburb.metaDescription]);

  return (
    <article>
      {/* ── Breadcrumb ── */}
      <nav
        aria-label="Breadcrumb"
        className="bg-teal-50 border-b border-teal-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
            <li>
              <Link
                to="/"
                className="text-teal-600 hover:text-teal-800 font-medium transition-colors"
                data-ocid="suburb.breadcrumb.link"
              >
                <Home className="inline h-3.5 w-3.5 mr-1 -mt-0.5" />
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-400">
              /
            </li>
            <li>
              <Link
                to="/"
                className="text-teal-600 hover:text-teal-800 transition-colors"
                data-ocid="suburb.areas.link"
              >
                Service Areas
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-400">
              /
            </li>
            <li className="text-gray-800 font-semibold" aria-current="page">
              Bond Cleaning {suburb.name}
            </li>
          </ol>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section
        className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 text-white py-16 sm:py-24"
        aria-labelledby="suburb-hero-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">
              Bond Cleaning {suburb.name}
            </Badge>
            <h1
              id="suburb-hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-balance"
            >
              {suburb.h1}
            </h1>
            <p className="text-teal-100 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              {suburb.intro}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button
                asChild
                size="lg"
                className="bg-white text-teal-700 hover:bg-teal-50 font-bold px-8 shadow-lg"
                data-ocid="suburb.cta.primary_button"
              >
                <Link to="/contact">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-lg transition-colors shadow-lg"
                data-ocid="suburb.whatsapp.primary_button"
                aria-label={`WhatsApp Tru Bond Back Cleaning for ${suburb.name} bond clean`}
              >
                <Phone className="h-4 w-4" />
                WhatsApp 0488 841 883
              </a>
            </div>

            {/* Trust Pills */}
            <div className="flex flex-wrap gap-3">
              {[
                "100% Bond Back Guarantee",
                "Free Re-Clean",
                "Fully Insured",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full border border-white/25"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-200" />
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us Section ── */}
      <section className="py-16 bg-white" aria-labelledby="suburb-why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              Why Choose Us
            </Badge>
            <h2
              id="suburb-why-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
            >
              Why {suburb.name} Renters Trust Tru Bond Back Cleaning
            </h2>
            <p className="text-gray-600">
              Here's what makes us the smart choice for your {suburb.name} bond
              clean.
            </p>
          </div>
          <ul className="max-w-2xl mx-auto space-y-4">
            {suburb.whyUs.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 bg-teal-50 rounded-xl px-5 py-4"
              >
                <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                <span className="text-gray-800 font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Content Blocks Section ── */}
      <section
        className="py-16 bg-gray-50"
        aria-labelledby="suburb-content-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              Our Service
            </Badge>
            <h2
              id="suburb-content-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-gray-900"
            >
              Everything You Need for Your {suburb.name} Bond Clean
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {suburb.contentBlocks.map((block, i) => (
              <Card
                key={block.heading}
                className="border-teal-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-bold mb-4 shrink-0">
                    {i + 1}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-lg mb-3 leading-snug">
                    {block.heading}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {block.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-16 bg-gradient-to-r from-teal-700 to-teal-500"
        aria-labelledby="suburb-cta-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="suburb-cta-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-4"
          >
            Ready to Book Your {suburb.name} Bond Clean?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            {suburb.closingCta}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-teal-700 hover:bg-teal-50 font-bold px-8 shadow-lg"
              data-ocid="suburb.cta.secondary_button"
            >
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-lg transition-colors shadow-lg"
              data-ocid="suburb.cta.whatsapp.primary_button"
              aria-label={`WhatsApp Tru Bond Back Cleaning for a ${suburb.name} bond clean quote`}
            >
              <Phone className="h-4 w-4" />
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>

      {/* ── Back to Areas ── */}
      <div className="bg-teal-50 border-t border-teal-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-800 font-medium transition-colors text-sm"
            data-ocid="suburb.back.link"
          >
            ← View all Melbourne service areas
          </Link>
        </div>
      </div>
    </article>
  );
}

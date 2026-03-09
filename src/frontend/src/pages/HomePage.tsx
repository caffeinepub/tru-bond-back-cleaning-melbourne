import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplets,
  Home,
  Phone,
  Shield,
  Sparkles,
  Star,
  Wind,
} from "lucide-react";
import { useEffect } from "react";

/* ── Data ──────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: Home,
    title: "End of Lease Cleaning",
    desc: "Full vacate clean that meets real estate agency standards. We cover every room, every corner.",
    slug: "/services#end-of-lease",
    img: "/assets/generated/hero-home.dim_1200x600.jpg",
    imgAlt: "End of lease cleaning Melbourne apartment fully cleaned",
  },
  {
    icon: Wind,
    title: "Carpet Steam Cleaning",
    desc: "Hot water extraction removes deep-set dirt, stains, and allergens from your carpets.",
    slug: "/services#carpet",
    img: "/assets/generated/service-carpet.dim_800x500.jpg",
    imgAlt:
      "Professional carpet steam cleaning service in Melbourne by Tru Bond Back Cleaning",
  },
  {
    icon: Sparkles,
    title: "Oven & Kitchen Deep Clean",
    desc: "Degrease and deep-clean your oven, stovetop, rangehood, and all kitchen surfaces.",
    slug: "/services#oven",
    img: "/assets/generated/service-kitchen.dim_800x500.jpg",
    imgAlt:
      "Sparkling clean oven and kitchen deep clean for end of lease Melbourne",
  },
  {
    icon: Droplets,
    title: "Bathroom & Toilet Cleaning",
    desc: "Scrub tiles, grout, fixtures, and vanities until they shine like new.",
    slug: "/services#bathroom",
    img: "/assets/generated/service-bathroom.dim_800x500.jpg",
    imgAlt:
      "Spotless bathroom cleaning service for bond back guarantee Melbourne",
  },
  {
    icon: CheckCircle2,
    title: "Window Cleaning",
    desc: "Streak-free inside and outside window cleaning, including tracks and frames.",
    slug: "/services#windows",
    img: "/assets/generated/service-windows.dim_800x500.jpg",
    imgAlt: "Professional window cleaning service Melbourne for end of lease",
  },
  {
    icon: Shield,
    title: "Pressure Washing",
    desc: "Blast away years of dirt from driveways, patios, decks, and outdoor areas.",
    slug: "/services#pressure",
    img: "/assets/generated/service-pressure.dim_800x500.jpg",
    imgAlt: "Pressure washing outdoor areas for end of lease clean Melbourne",
  },
];

const TRUST_STATS = [
  { num: "2,500+", label: "Happy Customers" },
  { num: "98%", label: "Bond Back Success" },
  { num: "10+ Years", label: "Industry Experience" },
  { num: "100%", label: "Satisfaction Guarantee" },
];

const TESTIMONIALS = [
  {
    name: "Sarah T.",
    suburb: "Richmond",
    rating: 5,
    text: "Got my full bond back after a tricky tenancy. The team cleaned things I didn't even notice were dirty. Absolutely worth every dollar!",
  },
  {
    name: "James K.",
    suburb: "St Kilda",
    rating: 5,
    text: "Booked online the night before move-out. The cleaners arrived on time, worked quickly, and the landlord signed off with no issues. Brilliant service!",
  },
  {
    name: "Priya M.",
    suburb: "Carlton",
    rating: 5,
    text: "They cleaned the oven so well my landlord asked which magic product they used. Highly recommend Tru Bond for any end of lease clean.",
  },
  {
    name: "Tom W.",
    suburb: "South Yarra",
    rating: 5,
    text: "The carpet steam cleaning made a massive difference. Stains I thought were permanent just disappeared. Super professional team!",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Get a Free Quote",
    desc: "Fill in our quick form or WhatsApp us with your property details. We'll give you a clear, no-surprise price.",
  },
  {
    step: "02",
    title: "We Come to You",
    desc: "Our certified cleaners arrive at your chosen date and time with all equipment and eco-friendly products.",
  },
  {
    step: "03",
    title: "We Clean Thoroughly",
    desc: "Every room gets the full treatment. We follow real estate inspection checklists to make sure nothing is missed.",
  },
  {
    step: "04",
    title: "Bond Back Guaranteed",
    desc: "If your agent finds anything we missed, we come back and re-clean for free. No questions asked.",
  },
];

const FAQS = [
  {
    id: "faq-1",
    q: "What is bond cleaning and why is it required?",
    a: "Bond cleaning (also called end of lease cleaning or vacate cleaning) is a thorough, professional clean of a rental property before the tenant moves out. Your landlord or property manager requires it so the home is returned to the same condition as when you moved in. Under Australian tenancy law, if the property is not left in a clean and tidy state, your landlord can use your bond (security deposit) to pay for cleaning costs. Getting a professional bond clean done is the easiest way to make sure you get your full bond money back.",
  },
  {
    id: "faq-2",
    q: "Why is bond cleaning important?",
    a: "Bond cleaning is important because your bond deposit (usually 4 weeks of rent) is at risk if the property is not cleaned to the required standard. Real estate agencies use strict inspection checklists, and even small things like dusty blinds or a greasy stovetop can result in bond deductions. A professional bond clean covers every item on that checklist — so you get your money back without arguing with your landlord. It also saves you time and stress during an already busy moving period.",
  },
  {
    id: "faq-3",
    q: "How much does a bond clean cost?",
    a: "The cost of a bond clean in Melbourne depends on the size of your property and the services you need. A rough guide: a 1-bedroom unit costs around $250–$380, a 2-bedroom house costs around $350–$500, a 3-bedroom house costs around $450–$650, and a 4-bedroom house costs around $600–$900. Carpet steam cleaning, oven cleaning, and pressure washing are sometimes priced separately. At Tru Bond Back Cleaning Melbourne, we give you a clear, itemised quote upfront — no hidden fees, no nasty surprises.",
  },
  {
    id: "faq-4",
    q: "What is full bond cleaning?",
    a: "Full bond cleaning (also called a full vacate clean) means every single area of the property is cleaned from top to bottom. This includes all rooms, bathrooms, kitchen (inside oven and fridge), laundry, garage, outdoor areas, windows (inside and outside), blinds, skirting boards, light fittings, ceiling fans, and carpets. Some companies charge extra for carpets and windows — make sure you ask. At Tru Bond Back Cleaning Melbourne, our full bond clean package covers everything on the standard real estate inspection checklist.",
  },
  {
    id: "faq-5",
    q: "Which are the top-rated bond cleaning companies near me in Melbourne?",
    a: `Here are five highly-rated bond cleaning companies worth considering:

1. **Jim's Cleaning** (www.jimscleaning.com.au) — Part of the Jim's Group franchise, Jim's Cleaning has a massive network of local franchisees across Melbourne. They offer end of lease cleans, carpet cleaning, and window cleaning. Known for reliable service and solid brand reputation.

2. **Fantastic Cleaners** (www.fantasticcleaners.com.au) — A tech-forward cleaning company with an easy online booking system. Fantastic Cleaners covers most Melbourne suburbs and offers a bond-back guarantee. Popular with renters for their transparent pricing.

3. **Busy Bee Cleaning** (www.busybeecleaning.com.au) — Busy Bee has been serving Melbourne homes for many years. They're known for thorough cleans and friendly staff. A good option for regular house cleaning as well as end of lease services.

4. **Melbourne Bond Cleaning** (www.melbournebondcleaning.com.au) — Specialists in bond and vacate cleans across greater Melbourne. They follow REIV-approved checklists and offer free re-cleans if needed. Highly rated for customer service.

5. **Tru Bond Cleaning** (https://trubondcleaningbrisbane.com) — Tru Bond Cleaning is a trusted local cleaning company with a strong track record in both Brisbane and Melbourne. They specialise in bond back cleaning, end of lease cleaning, and carpet steam cleaning. Their Melbourne team brings the same commitment to quality, offering a 100% bond back guarantee, eco-friendly products, and flexible scheduling to fit around your move-out date.`,
  },
  {
    id: "faq-6",
    q: "Which cleaning products are best for bond cleaning?",
    a: "Professional bond cleaners use heavy-duty products that are safe but highly effective. Some top products include: **Sugar Soap** (great for walls and skirting boards), **Selleys Oven Brite** for oven cleaning, **White King Bathroom Power Spray** for tiles and grout, **Exit Mould** for mould and mildew, and **Windex** for streak-free glass and windows. For general surfaces, **Pine O Cleen Multi-Purpose Cleaner** works well. For carpets, professional-grade pre-sprays like **Prochem Pre-Spray** are used before steam extraction. You can find most of these products at Bunnings, Woolworths, or Coles.",
  },
  {
    id: "faq-7",
    q: "How much does a professional bond cleaning typically cost?",
    a: `In Melbourne, professional bond cleaning typically costs: Studio/1-bedroom: $200–$380. 2-bedroom: $320–$500. 3-bedroom: $420–$650. 4-bedroom: $550–$900. 5-bedroom+: $700–$1,200+. These prices usually include standard cleaning of all rooms, bathrooms, and kitchen. Carpet steam cleaning, flea treatment, external window cleaning, and pressure washing are often priced as add-ons. Always ask for an itemised quote so you know exactly what's included. Cheap quotes that seem too good to be true often lead to a rushed clean and a failed inspection.`,
  },
  {
    id: "faq-8",
    q: "What products are best for bond cleaning carpets?",
    a: "For professional carpet cleaning results, the industry relies on these products: **Prochem Prespray** (available at prochem.co.uk/au retailers) — a pre-treatment that breaks down grease and soil before extraction. **Chemspec Traffic Lane Cleaner** — ideal for heavily trafficked areas and stubborn stains. **Bissell SpotClean Pro** (bissell.com.au) — a portable machine great for spot stain removal. **Vanish Carpet Power Powder** (available at Woolworths and Coles) — for DIY pre-treat before professional cleaning. For best results, always vacuum thoroughly before the cleaner arrives and point out any specific stains so they can be pre-treated.",
  },
  {
    id: "faq-9",
    q: "How do I choose a reliable bond cleaner?",
    a: `Choosing the right bond cleaner is important — a bad clean can cost you your deposit. Here's what to look for: ✅ They offer a re-clean guarantee (if the agent isn't happy, they come back free of charge). ✅ They follow the REIV (Real Estate Institute of Victoria) cleaning checklist. ✅ They're fully insured for public liability. ✅ They have genuine Google reviews with 4+ star ratings. ✅ They give you a clear, itemised written quote. ✅ They have experience with your specific property type. ✅ They use professional-grade equipment, not domestic vacuums. Tru Bond Back Cleaning Melbourne ticks all these boxes.`,
  },
  {
    id: "faq-10",
    q: "Can I book a bond cleaning company online with a satisfaction guarantee?",
    a: `Yes! At Tru Bond Back Cleaning Melbourne, you can book your bond clean online or via WhatsApp in just a few minutes. We offer a 100% satisfaction guarantee — if your property manager finds any issue with our cleaning, we'll come back and fix it at no extra cost to you. Our online booking is available 7 days a week, and we can often accommodate short-notice bookings within 24–48 hours. We confirm your booking via WhatsApp so you always know what's happening.`,
  },
  {
    id: "faq-11",
    q: "How much is a cleaner per hour in Melbourne?",
    a: `In Melbourne, a professional house cleaner typically charges between $35 and $70 per hour depending on the type of cleaning and level of experience. Basic house cleaning rates are usually $35–$50 per hour. Specialist end of lease cleaners charge $45–$65 per hour. Commercial or industrial cleaners may charge $55–$80 per hour. Keep in mind that hourly rates don't always give you a complete picture — a flat-rate bond clean quote is usually better value because you know exactly what you'll pay, regardless of how long the job takes.`,
  },
  {
    id: "faq-12",
    q: "How much is end of lease cleaning in Australia?",
    a: "Across Australia, end of lease cleaning costs vary by city and property size. Sydney tends to be the most expensive (10–20% more than Melbourne). Brisbane and Perth are similar to Melbourne. Regional areas are generally 15–25% cheaper. As a general guide for major cities: 1-bedroom unit: $220–$420. 2-bedroom: $320–$550. 3-bedroom: $430–$700. 4-bedroom: $580–$950. Always remember to ask whether carpet cleaning, window cleaning, and oven cleaning are included — some companies quote a low base price but charge heavily for these extras.",
  },
  {
    id: "faq-13",
    q: "How much should I pay a cleaner for 3 hours?",
    a: "At the standard Melbourne rate of $35–$65 per hour, three hours of cleaning will cost you $105–$195. What gets done in three hours depends on the size and condition of your home. For a small 1-bedroom apartment in reasonable condition, three hours is usually enough for a basic tidy clean. However, for an end of lease or bond clean, three hours is rarely sufficient — a proper bond clean of a 2-bedroom unit typically takes 6–10 hours with a team. We recommend booking a fixed-price bond clean rather than paying by the hour to avoid any surprises.",
  },
  {
    id: "faq-14",
    q: "What is the 20-minute rule in cleaning?",
    a: `The 20-minute rule is a popular cleaning productivity technique. The idea is simple: set a timer for 20 minutes and clean as much as you can in that time, then take a short break. It makes big cleaning tasks feel less overwhelming by breaking them into manageable chunks. This works great for regular maintenance cleaning. However, for bond cleaning, the 20-minute rule won't cut it! End of lease cleaning requires thorough, systematic work across every inch of the property. A professional bond clean team can typically complete the job in 4–8 hours depending on property size.`,
  },
  {
    id: "faq-15",
    q: "What is bond back cleaning?",
    a: `Bond back cleaning is another term for bond cleaning or end of lease cleaning. It refers to the professional cleaning of a rental property before you move out, with the specific goal of getting your full bond (security deposit) back. Your landlord or property manager inspects the property after you leave — if it's not clean enough, they can use your bond money to pay for cleaning. Bond back cleaning covers every area of the property from top to bottom: all rooms, kitchen, bathrooms, windows, carpets, outdoor areas, and more.`,
  },
  {
    id: "faq-16",
    q: "Is bond cleaning required in South Australia (SA)?",
    a: `Yes, bond cleaning is effectively required in South Australia. Under the Residential Tenancies Act 1995 (SA), tenants must leave the property in the same condition as when they moved in (allowing for fair wear and tear). If the property is not clean, the landlord can make a claim against the bond held by CBS (Consumer and Business Services). Many South Australian leases specifically require professional end of lease cleaning. While the law doesn't mandate you use a professional cleaner, doing so is strongly recommended — it's the safest way to ensure the property meets the required standard.`,
  },
  {
    id: "faq-17",
    q: "Can I get a 100% bond back guarantee?",
    a: `Yes! At Tru Bond Back Cleaning Melbourne, every booking comes with our 100% Bond Back Guarantee. Here's how it works: we clean your property to real estate inspection standards. If your property manager or landlord finds anything that doesn't meet their requirements (related to our cleaning), we'll return and re-clean that area at absolutely no extra cost to you. We keep records of the clean and can provide a receipt to show your agent. Our re-clean guarantee is valid for 72 hours after the initial clean, which covers most inspection windows. Book with confidence — we've got your back.`,
  },
];

/* ── Schema injection ─────────────────────────────────── */
function useLocalBusinessSchema() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Tru Bond Back Cleaning Melbourne",
      description:
        "Professional bond back cleaning and end of lease cleaning services in Melbourne, Victoria. 100% bond back guarantee.",
      url: "https://trubondcleaningmelbourne.com.au",
      telephone: "+61488841883",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Melbourne",
        addressRegion: "VIC",
        addressCountry: "AU",
      },
      areaServed: [
        "Melbourne CBD",
        "Southbank",
        "St Kilda",
        "Richmond",
        "Fitzroy",
        "Carlton",
        "South Yarra",
        "Prahran",
        "Toorak",
        "Brunswick",
      ],
      priceRange: "$$",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "247",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Bond Back Cleaning Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "End of Lease Cleaning" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Carpet Steam Cleaning" },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Oven & Kitchen Deep Clean",
            },
          },
        ],
      },
    });
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);
}

/* ── Component ─────────────────────────────────────────── */
export default function HomePage() {
  useLocalBusinessSchema();

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        aria-label="Hero section"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-home.dim_1200x600.jpg"
            alt="Spotlessly clean Melbourne apartment prepared for end of lease bond inspection by Tru Bond Back Cleaning Melbourne"
            className="w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-gradient absolute inset-0" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <Badge className="mb-5 bg-teal-400/20 text-teal-100 border-teal-400/40 text-sm font-medium px-4 py-1.5">
              ✓ Melbourne's #1 Bond Back Cleaning Specialists
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance mb-6">
              Get Your Full Bond Back —<br />
              <span className="text-teal-300">Guaranteed.</span>
            </h1>
            <p className="text-lg sm:text-xl text-teal-100 leading-relaxed mb-8 max-w-2xl">
              Tru Bond Back Cleaning Melbourne makes moving out easy. We clean
              your rental property to real estate inspection standards — or we
              come back for free. No stress, no nasty surprises.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Button
                asChild
                size="lg"
                className="bg-white text-teal-700 hover:bg-teal-50 font-bold text-base px-8 py-4 shadow-xl"
                data-ocid="hero.cta.primary_button"
              >
                <Link to="/contact">
                  Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-lg transition-colors text-base shadow-xl"
                data-ocid="hero.whatsapp.primary_button"
              >
                <Phone className="h-4 w-4" />
                WhatsApp Us Now
              </a>
            </div>

            {/* Trust pills */}
            <div className="flex flex-wrap gap-3">
              {[
                "100% Bond Back Guarantee",
                "Fully Insured",
                "Same-Day Bookings Available",
                "Eco-Friendly Products",
              ].map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/20"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-teal-700 py-10" aria-label="Trust statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {TRUST_STATS.map(({ num, label }) => (
              <div key={label}>
                <div className="font-display text-3xl font-bold text-white mb-1">
                  {num}
                </div>
                <div className="text-teal-200 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Overview ── */}
      <section className="py-20 bg-white" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              Our Services
            </Badge>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-balance"
            >
              Everything You Need to Pass Your Bond Inspection
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From carpets to kitchens, we cover every inch of your rental
              property so your landlord can't fault a thing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(({ icon: Icon, title, desc, slug, img, imgAlt }) => (
              <Link key={title} to={slug}>
                <Card className="card-hover border border-teal-100 overflow-hidden group h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={img}
                      alt={imgAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-display font-bold text-gray-900 text-lg mb-2 group-hover:text-teal-600 transition-colors">
                      {title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {desc}
                    </p>
                    <div className="flex items-center gap-1 mt-3 text-teal-600 text-sm font-semibold">
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              asChild
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8"
              data-ocid="services.cta.primary_button"
            >
              <Link to="/services">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 section-gradient" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
                Why Tru Bond?
              </Badge>
              <h2
                id="why-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-balance"
              >
                We Make Getting Your Bond Back Simple
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Moving out is stressful enough. At Tru Bond Back Cleaning
                Melbourne, we take the cleaning off your plate so you can focus
                on settling into your new home. We've helped over 2,500
                Melbourne renters get their full bond back.
              </p>
              <ul className="space-y-4">
                {[
                  {
                    title: "100% Bond Back Guarantee",
                    desc: "If your agent finds an issue with our clean, we come back for free within 72 hours.",
                  },
                  {
                    title: "REIV-Approved Checklist",
                    desc: "We clean to the same standard that real estate agents use during their final inspections.",
                  },
                  {
                    title: "Fully Insured & Police-Checked",
                    desc: "Every team member is background-checked, insured, and trained to professional standards.",
                  },
                  {
                    title: "No Hidden Fees",
                    desc: "Our quote is your final price. We never charge extra unless you request additional services.",
                  },
                  {
                    title: "Eco-Friendly Products",
                    desc: "We use non-toxic, biodegradable cleaning products that are safe for kids, pets, and the planet.",
                  },
                  {
                    title: "Flexible Scheduling",
                    desc: "Book 7 days a week, including weekends. We can often fit you in at short notice.",
                  },
                ].map(({ title, desc }) => (
                  <li key={title} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-teal-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-gray-900 text-sm">
                        {title}:{" "}
                      </span>
                      <span className="text-gray-600 text-sm">{desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-8 bg-teal-600 hover:bg-teal-700 text-white font-semibold"
                data-ocid="why.cta.primary_button"
              >
                <Link to="/contact">
                  Book Your Bond Clean <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/assets/generated/about-team.dim_800x500.jpg"
                  alt="Tru Bond Back Cleaning Melbourne team of professional cleaners"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              {/* Guarantee badge */}
              <div className="guarantee-badge absolute -bottom-5 -right-5 rounded-2xl px-6 py-4 text-center shadow-xl border-2 border-white">
                <div className="font-display font-bold text-2xl">100%</div>
                <div className="text-sm font-semibold">Bond Back</div>
                <div className="text-sm font-semibold">Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 bg-white" aria-labelledby="how-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              The Process
            </Badge>
            <h2
              id="how-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-balance"
            >
              How It Works — 4 Easy Steps
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Getting your bond back has never been this easy. Here's how we
              make it happen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div
                key={step}
                className="relative text-center p-6 rounded-xl bg-teal-50 border border-teal-100"
              >
                <div className="font-display text-5xl font-bold text-teal-200 mb-4 leading-none">
                  {step}
                </div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              asChild
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8"
              data-ocid="how.cta.primary_button"
            >
              <Link to="/contact">
                Start Your Booking <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        className="py-20 bg-teal-900"
        aria-labelledby="testimonials-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-700 text-teal-200 border-teal-600">
              Customer Reviews
            </Badge>
            <h2
              id="testimonials-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-white mb-4 text-balance"
            >
              Don't Just Take Our Word for It
            </h2>
            <p className="text-teal-200 text-lg max-w-2xl mx-auto">
              Over 2,500 Melbourne renters have trusted Tru Bond Back Cleaning
              to help them get their full deposit back.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map(({ name, suburb, rating, text }) => (
              <Card
                key={name}
                className="bg-teal-800/50 border-teal-700 text-white p-5"
              >
                <CardContent className="p-0">
                  <div
                    className="flex gap-0.5 mb-3"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].slice(0, rating).map((n) => (
                      <Star
                        key={n}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-teal-100 text-sm leading-relaxed mb-4">
                    "{text}"
                  </p>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {name}
                    </div>
                    <div className="text-teal-300 text-xs">
                      {suburb}, Melbourne
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Service Areas ── */}
      <section className="py-20 bg-teal-50" aria-labelledby="areas-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              Service Areas
            </Badge>
            <h2
              id="areas-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-balance"
            >
              Bond Cleaning Across Melbourne's Best Suburbs
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We cover all of Melbourne's inner suburbs. Click your suburb to
              learn how we can help you get your bond back.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              {
                slug: "melbourne-cbd",
                name: "Melbourne CBD",
                tagline: "Inner-city apartments",
              },
              {
                slug: "southbank",
                name: "Southbank",
                tagline: "Riverside luxury rentals",
              },
              {
                slug: "st-kilda",
                name: "St Kilda",
                tagline: "Beachside rental cleans",
              },
              {
                slug: "richmond",
                name: "Richmond",
                tagline: "Victorian terrace houses",
              },
              {
                slug: "fitzroy",
                name: "Fitzroy",
                tagline: "Heritage & modern homes",
              },
              {
                slug: "carlton",
                name: "Carlton",
                tagline: "Students & share houses",
              },
              {
                slug: "south-yarra",
                name: "South Yarra",
                tagline: "White-glove cleans",
              },
              {
                slug: "prahran",
                name: "Prahran",
                tagline: "Old & new rentals",
              },
              {
                slug: "toorak",
                name: "Toorak",
                tagline: "Premium rental market",
              },
              {
                slug: "brunswick",
                name: "Brunswick",
                tagline: "Warehouse & share homes",
              },
            ].map((area, idx) => (
              <Link
                key={area.slug}
                to="/suburbs/$slug"
                params={{ slug: area.slug }}
                data-ocid={`service_areas.item.${idx + 1}`}
                className="group flex flex-col gap-1.5 bg-white rounded-xl border border-teal-100 p-4 hover:border-teal-400 hover:shadow-md transition-all duration-200"
              >
                <CheckCircle2 className="h-5 w-5 text-teal-500 group-hover:text-teal-700 transition-colors" />
                <span className="font-semibold text-gray-900 text-sm group-hover:text-teal-700 transition-colors">
                  {area.name}
                </span>
                <span className="text-xs text-gray-500 group-hover:text-teal-600 transition-colors">
                  {area.tagline}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section
        className="py-20 bg-white"
        aria-labelledby="faq-heading"
        id="faq"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              Common Questions
            </Badge>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-balance"
            >
              Everything You Need to Know About Bond Cleaning in Melbourne
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We've answered the most common questions Melbourne renters ask
              about end of lease cleaning.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map(({ id, q, a }, idx) => (
              <AccordionItem
                key={id}
                value={id}
                className="border border-teal-100 rounded-xl overflow-hidden px-5"
                data-ocid={`faq.item.${idx + 1}`}
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-teal-600 hover:no-underline py-4 gap-4">
                  <span className="flex items-start gap-3">
                    <span className="shrink-0 bg-teal-100 text-teal-700 text-xs font-bold px-2 py-0.5 rounded-full mt-0.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-sm leading-relaxed pb-4 whitespace-pre-line">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-10">
            <Button
              asChild
              variant="outline"
              className="border-teal-600 text-teal-600 hover:bg-teal-50 font-semibold"
              data-ocid="faq.cta.secondary_button"
            >
              <Link to="/faq">
                View All FAQs <ChevronDown className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-16 bg-gradient-to-r from-teal-600 to-teal-800"
        aria-labelledby="cta-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="cta-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white mb-4 text-balance"
          >
            Ready to Get Your Bond Back?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of Melbourne renters who've trusted Tru Bond Back
            Cleaning to pass their final inspection. Get a free quote today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-teal-700 hover:bg-teal-50 font-bold px-8"
              data-ocid="cta.banner.primary_button"
            >
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-lg transition-colors"
              data-ocid="cta.whatsapp.primary_button"
            >
              <Phone className="h-4 w-4" />
              WhatsApp 0488 841 883
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

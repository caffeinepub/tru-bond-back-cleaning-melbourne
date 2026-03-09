import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { useEffect } from "react";

/* ── Page Meta ── */
function PageMeta() {
  useEffect(() => {
    document.title =
      "Bond Cleaning Services Melbourne | Tru Bond Back Cleaning";
    const desc = document.querySelector('meta[name="description"]');
    if (desc)
      desc.setAttribute(
        "content",
        "Explore Tru Bond Back Cleaning Melbourne's full range of services: end of lease cleaning, carpet steam cleaning, oven cleaning, bathroom cleaning, window cleaning, and pressure washing.",
      );
  }, []);
  return null;
}

const SERVICES = [
  {
    id: "end-of-lease",
    title: "End of Lease Cleaning",
    subtitle: "Your Complete Bond Back Package",
    img: "/assets/generated/hero-home.dim_1200x600.jpg",
    imgAlt:
      "Spotlessly clean Melbourne apartment prepared for end of lease bond inspection",
    badge: "Most Popular",
    features: [
      "All rooms cleaned top to bottom",
      "Skirting boards, light switches, door frames",
      "Oven & stovetop deep clean included",
      "All bathrooms scrubbed and sanitised",
      "Inside fridge cleaned",
      "Vacuum and mop all floors",
      "Cobwebs removed throughout",
      "Laundry cleaned and wiped down",
    ],
    description: `End of lease cleaning is the most important clean you'll ever do as a renter. When you move out of a rental property in Melbourne, your landlord or property manager inspects every corner of the home against the ingoing condition report. If the property doesn't meet the required standard, they can deduct money from your bond — and bonds in Melbourne typically range from $2,000 to $6,000 or more depending on the property.

At Tru Bond Back Cleaning Melbourne, our end of lease cleaning service covers every single item on the standard REIV (Real Estate Institute of Victoria) inspection checklist. We don't leave a single skirting board unwiped or a light switch untouched.

Our team of trained professional cleaners arrive with commercial-grade equipment and eco-friendly products. We clean every room systematically — starting from the top of the room (ceiling fans, light fittings, cornices) and working our way down to the floors. This top-to-bottom approach means nothing gets missed and nothing gets re-dirtied after cleaning.

What does our end of lease clean cover? We clean all bedrooms, living areas, hallways, and common spaces. In the kitchen, we degrease the oven, clean the stovetop and rangehood filters, wipe down all cabinetry inside and out, clean the splashback, and sanitise the sink. Bathrooms and toilets are scrubbed from floor to ceiling — tiles, grout, shower screens, taps, mirrors, vanities, and exhaust fans all get attention. We vacuum carpets, mop hard floors, clean skirting boards, wipe door frames and handles, remove cobwebs, and clean light switches throughout the property. The laundry, garage, and outdoor areas are also included.

One of the things Melbourne renters love about our service is our re-clean guarantee. If your property manager identifies any issue related to our cleaning within 72 hours of the clean, we come back and fix it at no extra cost to you. This guarantee takes all the risk off your shoulders.

We're also flexible with scheduling. We know end of lease dates are often fixed and stressful — you're coordinating removalists, new rental agreements, and utility connections all at once. We offer bookings 7 days a week, with short-notice availability when possible. Book online, via WhatsApp, or give us a call.

Don't risk your bond. Book Melbourne's most trusted end of lease cleaning team today.`,
  },
  {
    id: "carpet",
    title: "Carpet Steam Cleaning",
    subtitle: "Deep Clean That Removes Stains & Odours",
    img: "/assets/generated/service-carpet.dim_800x500.jpg",
    imgAlt:
      "Professional carpet steam cleaning service in Melbourne by Tru Bond Back Cleaning",
    badge: "Highly Recommended",
    features: [
      "Hot water extraction method",
      "Pre-treatment of stains and heavy traffic areas",
      "Pet odour and urine treatment available",
      "Deodorising and sanitising",
      "Fast dry times (2–4 hours)",
      "Commercial-grade truck-mount or portable equipment",
      "All carpet types including wool and Berber",
      "Free stain pre-treatment included",
    ],
    description: `Carpet cleaning is one of the most common reasons landlords make bond deductions. Over the course of a tenancy, even the most careful tenant builds up soil, dust, pet dander, and staining in their carpets. Vacuuming helps, but it doesn't remove the deep-set grime that accumulates in carpet fibres over months and years. By the time you move out, your carpets may look significantly worse than when you moved in — and that difference comes out of your bond.

At Tru Bond Back Cleaning Melbourne, we use the hot water extraction (HWE) method — also known as steam cleaning — which is the most effective method for deep cleaning carpets. Our technicians use commercial-grade carpet cleaning machines that inject hot water mixed with a cleaning solution deep into the carpet pile. The machine then extracts the water along with all the loosened dirt, grime, allergens, and stains. The result is a thoroughly deep-cleaned carpet that looks, smells, and feels like new.

Before we start the main clean, we pre-treat high-traffic areas and any visible stains with specialised pre-spray solutions. These solutions break down the soil and staining so it can be effectively removed during extraction. Stubborn stains — including coffee, wine, food, and mould — are treated individually with targeted spot-treatment products.

We also offer pet odour and urine treatment, which is a common requirement in rental properties where pets have been kept. Our enzymatic treatments break down the organic compounds responsible for pet odours at a molecular level, rather than simply masking the smell. After treatment, your carpets will smell clean and fresh — not perfumed.

One common concern renters have is drying time. Our commercial equipment extracts the majority of the moisture during the cleaning process, leaving carpets only slightly damp. In normal Melbourne conditions, carpets are typically ready to walk on within 2–4 hours. We recommend opening windows and using fans to speed up the process if you're on a tight timeline.

Our carpet cleaning service covers all types of carpets including loop pile, cut pile, wool, nylon, and Berber. We cover all rooms and can also clean rugs, stairs, and hallway runners.

Always book carpet cleaning as part of your end of lease package — it's the combination that gives you the best chance of passing your final inspection with flying colours.`,
  },
  {
    id: "oven",
    title: "Oven & Kitchen Deep Clean",
    subtitle: "Degrease and Restore Your Kitchen",
    img: "/assets/generated/service-kitchen.dim_800x500.jpg",
    imgAlt:
      "Sparkling clean oven and kitchen deep clean for end of lease Melbourne",
    badge: "High Impact",
    features: [
      "Oven interior, racks, and tray degreased",
      "Stovetop and burners cleaned",
      "Rangehood and filters degreased",
      "Splashback scrubbed",
      "Cabinetry inside and out",
      "Benchtops and sink polished",
      "Microwave and dishwasher interior",
      "Fridge interior cleaned",
    ],
    description: `The kitchen is the number one area where rental bond claims happen in Melbourne. Ovens in particular are notorious for accumulated grease, baked-on food residue, and carbon deposits that build up over a tenancy. Even if you clean your oven regularly, the inside of an oven after a year of cooking looks very different from a brand-new one. Real estate agents check ovens closely during final inspections, and a greasy oven is an immediate red flag that leads to bond deductions.

At Tru Bond Back Cleaning Melbourne, our oven and kitchen deep clean service is designed to restore your kitchen to a condition that satisfies even the most eagle-eyed property manager. We use commercial-strength degreasers and specialised oven cleaning products to break down even the most stubbornly baked-on grease and carbon deposits. These are not the products you find at Woolworths — our professional-grade solutions work faster and more effectively on heavy kitchen build-up.

Here's what our kitchen deep clean covers: We start with the oven, removing the racks, trays, and any removable components for individual soaking and scrubbing. The oven cavity, door glass, and seal are cleaned thoroughly. Baked-on carbon on the oven floor and ceiling is treated with our heavy-duty degreaser and carefully removed.

Next, we tackle the stovetop and burners. Spilled food and grease around burner grates is broken down and removed. The rangehood and its filters — which collect cooking grease over time — are degreased and cleaned. Heavily clogged rangehood filters can cause real problems at inspection, so this is an area we pay close attention to.

Cabinetry, both inside and outside, is wiped down and cleaned. Over time, kitchen cabinets accumulate a film of cooking grease and fingerprints that is especially visible on white or glossy surfaces. We clean handles, edges, and interiors so everything looks fresh. The benchtops and splashback are scrubbed and polished, the sink is cleaned and descaled, and the dishwasher interior and microwave are wiped clean.

If required, we also clean the inside of the fridge and freezer. This is particularly important if the fridge was supplied by the landlord, as any food residue or odour inside the fridge can result in a bond claim.

Our kitchen deep clean is available as a standalone service or as part of our full end of lease cleaning package. Book today and make your kitchen inspection-ready.`,
  },
  {
    id: "bathroom",
    title: "Bathroom & Toilet Cleaning",
    subtitle: "Spotless From Floor to Ceiling",
    img: "/assets/generated/service-bathroom.dim_800x500.jpg",
    imgAlt:
      "Spotless bathroom cleaning service for bond back guarantee Melbourne",
    badge: "Inspection Critical",
    features: [
      "Tiles and grout scrubbed",
      "Shower screen descaled and polished",
      "Taps, showerhead, and fixtures cleaned",
      "Toilet bowls, seat, and cistern sanitised",
      "Vanity and mirror polished",
      "Exhaust fan cleaned",
      "Mould treatment included",
      "Floor scrubbed and mopped",
    ],
    description: `Bathrooms and toilets are another major focus area during final rental inspections in Melbourne. Over time, soap scum builds up on tiles and shower screens, limescale deposits form on taps and shower heads, grout between tiles can darken with mould and mildew, and the general cleanliness of toilets and basins can deteriorate despite regular cleaning. These are the kinds of issues that property managers notice immediately, and they're common causes of bond deductions.

At Tru Bond Back Cleaning Melbourne, our bathroom and toilet cleaning service goes beyond the weekly wipe-down. We use commercial-grade acid-based cleaners to remove limescale and mineral deposits from taps, shower heads, and glass surfaces. We use alkaline-based grout cleaners and specialised brushes to scrub and brighten tile grout. And we use mould-treatment solutions to remove and prevent the black mould that commonly appears in shower corners and along grout lines.

Here's what our bathroom clean covers: We start at the top of each bathroom, cleaning the exhaust fan, light fittings, and ceiling if there are any mould spots. Tiles on walls and floors are scrubbed with the appropriate product for the tile type — we're careful to use the right cleaner to avoid damaging grouted surfaces. Shower screens, whether glass or acrylic, are treated with lime and soap scum removers and polished to a streak-free finish.

Shower heads and taps are descaled and polished until they shine. The bath (where applicable) is scrubbed inside and out. Vanity units, including the basin, taps, and cabinetry underneath, are cleaned thoroughly. Mirrors are cleaned streak-free. The toilet is treated with a specialist toilet cleaner — inside the bowl, under the rim, the seat, the cistern, and the exterior of the toilet are all cleaned and sanitised.

We pay special attention to grout, as discoloured or mouldy grout is one of the most common reasons bathroom cleaning fails a final inspection. Our technicians use manual and electric grout brushes to restore grout to its original colour where possible. In cases of severe mould, we apply professional mould-treatment products that kill the spores and stop them returning in the short term.

The bathroom floor is cleaned last — scrubbed and mopped, including the area behind the toilet and the corners where floors meet walls. We also clean the laundry and any ensuite bathrooms in the property.

Our bathroom cleaning service is available as a standalone service or as part of a full end of lease clean. Book today and face your final inspection with confidence.`,
  },
  {
    id: "windows",
    title: "Window Cleaning",
    subtitle: "Crystal-Clear, Streak-Free Results",
    img: "/assets/generated/service-windows.dim_800x500.jpg",
    imgAlt: "Professional window cleaning service Melbourne for end of lease",
    badge: "Streak-Free Guarantee",
    features: [
      "Inside and outside window panes",
      "Tracks and frames wiped clean",
      "Window sills cleaned",
      "Fly screens cleaned",
      "Sliding door tracks",
      "Mirrors cleaned",
      "Commercial squeegee technique",
      "High-reach windows available",
    ],
    description: `Clean windows make an enormous difference to how a property looks and feels. Dirty, streaky, or flyspot-covered windows are an immediate red flag for property managers during final inspections — and they're also one of the most commonly overlooked areas when tenants try to do their own end of lease clean. Window cleaning looks easy, but getting truly streak-free results on every window in a property requires the right technique, tools, and products.

At Tru Bond Back Cleaning Melbourne, our window cleaning service covers all internal and external window surfaces, including the window frames, tracks, sills, and fly screens. We use professional-grade squeegees with rubber blades that glide across the glass without leaving streaks. Our cleaning solution is specifically formulated for glass — it removes fingerprints, flyspecks, bird marks, and general grime without leaving any residue.

Here's what our window cleaning service includes: We clean both the inside and outside of every window in the property. This is important because external windows often have a build-up of environmental grime — pollen, pollution, rain residue, and bird droppings — that is invisible from inside but obvious during an inspection. Internal windows and glass panels accumulate fingerprints, smudges, dust, and cooking steam residue over time.

Window frames and tracks are a commonly missed area in DIY cleaning. Over time, window tracks collect an extraordinary amount of dust, dead insects, mould, and general grime. We use brushes and specialised tools to clean window tracks thoroughly, removing all debris. Window sills are wiped clean. Fly screens are removed, cleaned, and replaced. Sliding door tracks and the glass panels of sliding doors are also included.

We also clean all mirrors in the property — bathroom mirrors, wardrobe mirrors, and any other mirrored surfaces — to a streak-free finish.

For properties with high or difficult-to-reach windows, we carry the appropriate extension equipment to reach upper-storey windows safely. We do not clean windows that require the use of ladders exceeding safe working heights without prior arrangement — but we cover the vast majority of residential windows in standard Melbourne homes and apartments.

Our window cleaning service is available as a standalone booking or as part of our full end of lease cleaning package. Clean windows make everything else look better — don't overlook this important step in your move-out clean.`,
  },
  {
    id: "pressure",
    title: "Pressure Washing",
    subtitle: "Blast Away Outdoor Grime",
    img: "/assets/generated/service-pressure.dim_800x500.jpg",
    imgAlt: "Pressure washing outdoor areas for end of lease clean Melbourne",
    badge: "Outdoor Specialist",
    features: [
      "Driveway and pathways blasted clean",
      "Patio and deck pressure washing",
      "Fences and walls cleaned",
      "Garage floor cleaned",
      "Outdoor furniture areas",
      "Mould and algae removal",
      "Professional commercial equipment",
      "Safe for most outdoor surfaces",
    ],
    description: `Outdoor areas are often the last thing renters think about when preparing for a final inspection — but they're among the first things a property manager checks when they arrive at the property. Over the course of a tenancy, outdoor surfaces like driveways, pathways, patios, and decks accumulate an astonishing amount of grime, oil stains, mould, algae, and weathering. Manual scrubbing can make a dent, but it takes enormous time and effort to get outdoor surfaces properly clean by hand.

At Tru Bond Back Cleaning Melbourne, our pressure washing service uses commercial-grade high-pressure equipment to blast outdoor surfaces clean quickly and effectively. Our equipment delivers significantly more pressure than the domestic pressure washers available at hardware stores — this means we can remove stains and build-up that standard equipment simply cannot touch.

Here's what our pressure washing service covers: Driveways are one of the most common areas that benefit from pressure washing — oil drips, tyre marks, and general grime build up over months and years, and by the time you leave a property the driveway can look dramatically different from when you moved in. Pathways and garden walkways are similarly affected by foot traffic, moss, and mildew. Our pressure washing can dramatically improve the appearance of these surfaces.

Patios and outdoor entertainment areas often accumulate mould and algae in Melbourne's variable climate. Green or black growth on outdoor tiles or concrete is common and hard to remove without pressure equipment. We can remove this effectively, leaving the surface clean and bright. Decks — timber or composite — require careful attention since excessive pressure can damage the surface. We use the appropriate pressure level and technique for each surface type.

Fences, particularly colorbond and timber fencing, can benefit from a gentle pressure wash to remove mould, cobwebs, and general weathering. We're careful to use appropriate pressure levels that clean without causing damage.

The garage floor is an often overlooked area — oil stains, tyre marks, and general grime on garage floors can be dramatically improved with pressure washing. We also clean the garage interior walls and door as part of the service.

Our pressure washing service is available as a standalone booking or as part of an end of lease package. If your property has significant outdoor areas, we strongly recommend adding pressure washing to your end of lease clean to give your entire property the best chance of passing inspection.`,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageMeta />

      {/* ── Hero ── */}
      <section
        className="bg-gradient-to-br from-teal-900 to-teal-700 py-20 px-4"
        aria-labelledby="services-hero-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-teal-600 text-teal-100 border-teal-500">
            Professional Cleaning Services
          </Badge>
          <h1
            id="services-hero-heading"
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 text-balance"
          >
            Melbourne Bond Cleaning Services
          </h1>
          <p className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            We offer a complete range of end of lease and bond back cleaning
            services for Melbourne renters. Every service comes with our 100%
            Bond Back Guarantee.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-teal-700 hover:bg-teal-50 font-bold"
              data-ocid="services.hero.primary_button"
            >
              <Link to="/contact">
                Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-lg transition-colors"
              data-ocid="services.hero.whatsapp.primary_button"
            >
              <Phone className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Services Detail ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICES.map(
            (
              {
                id,
                title,
                subtitle,
                img,
                imgAlt,
                badge,
                features,
                description,
              },
              idx,
            ) => (
              <article
                key={id}
                id={id}
                className="scroll-mt-24"
                aria-labelledby={`service-${id}-heading`}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                >
                  {/* Image */}
                  <div
                    className={`relative rounded-2xl overflow-hidden shadow-xl ${idx % 2 === 1 ? "lg:col-start-2" : ""}`}
                  >
                    <img
                      src={img}
                      alt={imgAlt}
                      className="w-full h-72 sm:h-96 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-teal-600 text-white border-none font-semibold">
                        {badge}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={idx % 2 === 1 ? "lg:col-start-1" : ""}>
                    <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
                      Service {String(idx + 1).padStart(2, "0")}
                    </Badge>
                    <h2
                      id={`service-${id}-heading`}
                      className="font-display text-3xl font-bold text-gray-900 mb-1"
                    >
                      {title}
                    </h2>
                    <p className="text-teal-600 font-semibold mb-4">
                      {subtitle}
                    </p>

                    {/* Features checklist */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* Full description */}
                    <div className="prose prose-sm prose-teal max-w-none text-gray-600 leading-relaxed mb-6">
                      {description.split("\n\n").map((para, i) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: static description paragraph split
                        <p key={i} className="mb-3">
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        asChild
                        className="bg-teal-600 hover:bg-teal-700 text-white font-semibold"
                        data-ocid={`services.${id}.cta.primary_button`}
                      >
                        <Link to="/contact">
                          Book This Service{" "}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <a
                        href="https://wa.me/61488841883"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-teal-600 text-teal-600 hover:bg-teal-50 font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
                      >
                        <Phone className="h-3.5 w-3.5" /> Get a Quote
                      </a>
                    </div>
                  </div>
                </div>

                {idx < SERVICES.length - 1 && (
                  <hr className="mt-16 border-teal-100" />
                )}
              </article>
            ),
          )}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-16 bg-teal-50 border-t border-teal-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
            WhatsApp us with your property details and we'll recommend exactly
            what you need to pass your inspection.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-8"
              data-ocid="services.bottom.cta.primary_button"
            >
              <Link to="/contact">Get Free Advice</Link>
            </Button>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-2 rounded-lg transition-colors"
              data-ocid="services.whatsapp.primary_button"
            >
              <Phone className="h-4 w-4" /> WhatsApp 0488 841 883
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

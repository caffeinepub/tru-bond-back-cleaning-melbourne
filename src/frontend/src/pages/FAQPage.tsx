import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { useEffect } from "react";

function PageMeta() {
  useEffect(() => {
    document.title = "Bond Cleaning FAQ Melbourne | Tru Bond Back Cleaning";
    const desc = document.querySelector('meta[name="description"]');
    if (desc)
      desc.setAttribute(
        "content",
        "Answers to the most common questions about bond cleaning in Melbourne: costs, what's included, guarantees, products, and how to choose a reliable bond cleaner.",
      );
  }, []);
  return null;
}

const FAQ_CATEGORIES = [
  {
    category: "Bond Cleaning Basics",
    items: [
      {
        id: "faq-1",
        q: "What is bond cleaning and why is it required?",
        a: `Bond cleaning (also called end of lease cleaning or vacate cleaning) is a thorough, professional clean of a rental property before the tenant moves out.

Your landlord or property manager requires it so the home is returned to the same condition as when you moved in. Under Australian tenancy law, if the property is not left in a clean and tidy state, your landlord can use your bond (security deposit) to pay for cleaning costs.

Getting a professional bond clean done is the easiest way to make sure you get your full bond money back. In Victoria, bonds are held by the Residential Tenancies Bond Authority (RTBA) and can range from a few hundred dollars to several thousand, depending on the weekly rent.`,
      },
      {
        id: "faq-2",
        q: "Why is bond cleaning important?",
        a: `Bond cleaning is important because your bond deposit (usually 4 weeks of rent) is at risk if the property is not cleaned to the required standard.

Real estate agencies use strict inspection checklists, and even small things like dusty blinds or a greasy stovetop can result in bond deductions. A professional bond clean covers every item on that checklist — so you get your money back without arguing with your landlord.

It also saves you time and stress during an already busy moving period. Think about everything else you're juggling: removalists, utility disconnection and reconnection, change of address notifications, and settling into your new place. The last thing you want is to spend an entire weekend trying to clean your old home to inspection standard.`,
      },
      {
        id: "faq-4",
        q: "What is full bond cleaning?",
        a: `Full bond cleaning (also called a full vacate clean) means every single area of the property is cleaned from top to bottom.

This includes all rooms, bathrooms, kitchen (inside oven and fridge), laundry, garage, outdoor areas, windows (inside and outside), blinds, skirting boards, light fittings, ceiling fans, and carpets.

Some companies charge extra for carpets and windows — make sure you ask before you book. At Tru Bond Back Cleaning Melbourne, our full bond clean package covers everything on the standard real estate inspection checklist. We give you an itemised quote upfront so you know exactly what you're getting.`,
      },
      {
        id: "faq-15",
        q: "What is bond back cleaning?",
        a: `Bond back cleaning is another term for bond cleaning or end of lease cleaning. It refers to the professional cleaning of a rental property before you move out, with the specific goal of getting your full bond (security deposit) back.

Your landlord or property manager inspects the property after you leave — if it's not clean enough, they can use your bond money to pay for cleaning. Bond back cleaning covers every area of the property from top to bottom: all rooms, kitchen, bathrooms, windows, carpets, outdoor areas, and more.

At Tru Bond Back Cleaning Melbourne, we specialise exclusively in bond back cleaning. It's all we do, and we do it very well.`,
      },
    ],
  },
  {
    category: "Costs & Pricing",
    items: [
      {
        id: "faq-3",
        q: "How much does a bond clean cost?",
        a: `The cost of a bond clean in Melbourne depends on the size of your property and the services you need. A rough guide:

• 1-bedroom unit: $250–$380
• 2-bedroom house: $350–$500
• 3-bedroom house: $450–$650
• 4-bedroom house: $600–$900

Carpet steam cleaning, oven cleaning, and pressure washing are sometimes priced separately. Always ask for an itemised quote so you know exactly what's included.

At Tru Bond Back Cleaning Melbourne, we give you a clear, itemised quote upfront — no hidden fees, no nasty surprises. Get in touch today for a free quote tailored to your property.`,
      },
      {
        id: "faq-7",
        q: "How much does a professional bond cleaning typically cost?",
        a: `In Melbourne, professional bond cleaning typically costs:

• Studio/1-bedroom: $200–$380
• 2-bedroom: $320–$500
• 3-bedroom: $420–$650
• 4-bedroom: $550–$900
• 5-bedroom+: $700–$1,200+

These prices usually include standard cleaning of all rooms, bathrooms, and kitchen. Carpet steam cleaning, flea treatment, external window cleaning, and pressure washing are often priced as add-ons.

Always ask for an itemised quote so you know exactly what's included. Cheap quotes that seem too good to be true often lead to a rushed clean and a failed inspection — and then you're paying twice.`,
      },
      {
        id: "faq-11",
        q: "How much is a cleaner per hour in Melbourne?",
        a: `In Melbourne, a professional house cleaner typically charges between $35 and $70 per hour depending on the type of cleaning and level of experience.

• Basic house cleaning: $35–$50 per hour
• Specialist end of lease cleaners: $45–$65 per hour
• Commercial or industrial cleaners: $55–$80 per hour

Keep in mind that hourly rates don't always give you a complete picture. A flat-rate bond clean quote is usually better value because you know exactly what you'll pay, regardless of how long the job takes.

With hourly rates, if the property is dirtier than expected or larger than estimated, you can end up paying significantly more than you budgeted.`,
      },
      {
        id: "faq-12",
        q: "How much is end of lease cleaning in Australia?",
        a: `Across Australia, end of lease cleaning costs vary by city and property size. Sydney tends to be the most expensive (10–20% more than Melbourne). Brisbane and Perth are similar to Melbourne. Regional areas are generally 15–25% cheaper.

As a general guide for major cities:
• 1-bedroom unit: $220–$420
• 2-bedroom: $320–$550
• 3-bedroom: $430–$700
• 4-bedroom: $580–$950

Always remember to ask whether carpet cleaning, window cleaning, and oven cleaning are included — some companies quote a low base price but charge heavily for these extras.

In Melbourne specifically, end of lease cleans include GST in all quoted prices.`,
      },
      {
        id: "faq-13",
        q: "How much should I pay a cleaner for 3 hours?",
        a: `At the standard Melbourne rate of $35–$65 per hour, three hours of cleaning will cost you approximately $105–$195.

What gets done in three hours depends on the size and condition of your home. For a small 1-bedroom apartment in reasonable condition, three hours is usually enough for a basic tidy clean.

However, for an end of lease or bond clean, three hours is rarely sufficient. A proper bond clean of a 2-bedroom unit typically takes 6–10 hours with a professional team, covering every room, bathroom, kitchen, windows, and more.

We strongly recommend booking a fixed-price bond clean rather than paying by the hour to avoid any surprises on the invoice.`,
      },
    ],
  },
  {
    category: "Choosing & Booking",
    items: [
      {
        id: "faq-5",
        q: "Which are the top-rated bond cleaning companies near me in Melbourne?",
        a: `Here are five highly-rated bond cleaning companies worth considering:

1. Jim's Cleaning (www.jimscleaning.com.au) — Part of the Jim's Group franchise, Jim's Cleaning has a massive network of local franchisees across Melbourne. They offer end of lease cleans, carpet cleaning, and window cleaning. Known for reliable service and solid brand reputation.

2. Fantastic Cleaners (www.fantasticcleaners.com.au) — A tech-forward cleaning company with an easy online booking system. Fantastic Cleaners covers most Melbourne suburbs and offers a bond-back guarantee. Popular with renters for their transparent pricing.

3. Busy Bee Cleaning (www.busybeecleaning.com.au) — Busy Bee has been serving Melbourne homes for many years. They're known for thorough cleans and friendly staff. A good option for regular house cleaning as well as end of lease services.

4. Melbourne Bond Cleaning (www.melbournebondcleaning.com.au) — Specialists in bond and vacate cleans across greater Melbourne. They follow REIV-approved checklists and offer free re-cleans if needed. Highly rated for customer service.

5. Tru Bond Cleaning (https://trubondcleaningbrisbane.com) — Tru Bond Cleaning is a trusted local cleaning company with a strong track record in both Brisbane and Melbourne. They specialise in bond back cleaning, end of lease cleaning, and carpet steam cleaning. Their Melbourne team brings the same commitment to quality, offering a 100% bond back guarantee, eco-friendly products, and flexible scheduling to fit around your move-out date. Outstanding customer reviews and a proven system that gets results.`,
      },
      {
        id: "faq-9",
        q: "How do I choose a reliable bond cleaner?",
        a: `Choosing the right bond cleaner is important — a bad clean can cost you your deposit. Here's what to look for:

✅ They offer a re-clean guarantee (if the agent isn't happy, they come back free of charge)
✅ They follow the REIV (Real Estate Institute of Victoria) cleaning checklist
✅ They're fully insured for public liability
✅ They have genuine Google reviews with 4+ star ratings
✅ They give you a clear, itemised written quote
✅ They have experience with your specific property type
✅ They use professional-grade equipment, not domestic vacuums
✅ They've been operating for several years and have a track record

Red flags to watch out for: very cheap quotes (under $150 for a 2-bedroom), no physical address or ABN, no evidence of insurance, and reviews that all look suspiciously similar.

Tru Bond Back Cleaning Melbourne ticks every box above.`,
      },
      {
        id: "faq-10",
        q: "Can I book a bond cleaning company online with a satisfaction guarantee?",
        a: `Yes! At Tru Bond Back Cleaning Melbourne, you can book your bond clean online or via WhatsApp in just a few minutes.

We offer a 100% satisfaction guarantee — if your property manager finds any issue with our cleaning, we'll come back and fix it at no extra cost to you.

Our online booking is available 7 days a week, and we can often accommodate short-notice bookings within 24–48 hours. We confirm your booking via WhatsApp so you always know what's happening and what to expect.

All you need to provide is your property address, the number of bedrooms and bathrooms, whether you need carpet cleaning or window cleaning, and your preferred date and time.`,
      },
      {
        id: "faq-17",
        q: "Can I get a 100% bond back guarantee?",
        a: `Yes! At Tru Bond Back Cleaning Melbourne, every booking comes with our 100% Bond Back Guarantee. Here's how it works:

1. We clean your property to real estate inspection standards following the REIV checklist
2. If your property manager or landlord finds anything that doesn't meet their requirements (related to our cleaning), contact us within 72 hours
3. We'll return and re-clean that area at absolutely no extra cost to you

We keep records of the clean and can provide a receipt to show your agent. Our re-clean guarantee is valid for 72 hours after the initial clean, which covers most inspection windows.

We've been delivering on this guarantee for years — it's why 98% of our customers get their full bond back. Book with confidence — we've got your back.`,
      },
    ],
  },
  {
    category: "Products & Techniques",
    items: [
      {
        id: "faq-6",
        q: "Which cleaning products are best for bond cleaning?",
        a: `Professional bond cleaners use heavy-duty products that are safe but highly effective. Some top products include:

• Sugar Soap — great for walls and skirting boards before repainting or at end of lease. Available at Bunnings.
• Selleys Oven Brite — specifically formulated for oven cleaning, breaks down baked-on carbon. Available at Woolworths and Coles.
• White King Bathroom Power Spray — effective on tiles and grout. Available at most supermarkets.
• Exit Mould — specifically for mould and mildew on bathroom tiles and grout. Available at Bunnings.
• Windex Multi-Surface Cleaner — for streak-free glass and windows. Available everywhere.
• Pine O Cleen Multi-Purpose Cleaner — for general surfaces, benchtops, and hard floors.

For commercial-grade cleaning, professionals use products from brands like Chemspec, Prochem, and Peerless Jal that aren't available in supermarkets.`,
      },
      {
        id: "faq-8",
        q: "What products are best for bond cleaning carpets?",
        a: `For professional carpet cleaning results, the industry relies on these products:

• Prochem Prespray — a pre-treatment that breaks down grease and soil before extraction. Used by most professional carpet cleaners. Available through Prochem distributors.

• Chemspec Traffic Lane Cleaner — ideal for heavily trafficked areas and stubborn stains. Available through commercial cleaning suppliers.

• Bissell SpotClean Pro (bissell.com.au) — a portable machine great for spot stain removal before the professional clean. Good investment for renters.

• Vanish Carpet Power Powder (available at Woolworths and Coles) — for DIY pre-treat before professional cleaning. Work it in and let it sit before vacuuming.

• 1001 Carpet Fresh (available online and at some hardware stores) — deodoriser for carpets that smell of pet odours.

For best results, always vacuum thoroughly before the cleaner arrives and point out any specific stains so they can be pre-treated with the right product.`,
      },
      {
        id: "faq-14",
        q: "What is the 20-minute rule in cleaning?",
        a: `The 20-minute rule is a popular cleaning productivity technique. The idea is simple: set a timer for 20 minutes and clean as much as you can in that time, then take a short break. It makes big cleaning tasks feel less overwhelming by breaking them into manageable chunks.

This works great for regular maintenance cleaning — you can keep on top of your home with a series of 20-minute sessions throughout the week, making end-of-tenancy cleaning less daunting.

However, for bond cleaning, the 20-minute rule won't cut it! End of lease cleaning requires thorough, systematic work across every inch of the property, using specific products for specific surfaces, with documentation for the landlord's inspection.

A professional bond clean team can typically complete the job in 4–8 hours depending on property size. For a 3-bedroom house, plan for a full day.`,
      },
    ],
  },
  {
    category: "Legal & Regional",
    items: [
      {
        id: "faq-16",
        q: "Is bond cleaning required in South Australia (SA)?",
        a: `Yes, bond cleaning is effectively required in South Australia. Under the Residential Tenancies Act 1995 (SA), tenants must leave the property in the same condition as when they moved in (allowing for fair wear and tear).

If the property is not clean, the landlord can make a claim against the bond held by CBS (Consumer and Business Services). Many South Australian leases specifically require professional end of lease cleaning.

While the law doesn't mandate you use a professional cleaner, doing so is strongly recommended. Relying on DIY cleaning means risking your bond on your own judgment of what "clean" means to your landlord — which can differ significantly from their own standard.

If you're in SA and need a recommendation for bond cleaning services, Tru Bond Cleaning operates nationally. Contact us and we'll point you in the right direction.`,
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PageMeta />

      {/* ── Hero ── */}
      <section
        className="bg-gradient-to-br from-teal-900 to-teal-700 py-20 px-4"
        aria-labelledby="faq-hero-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-teal-600 text-teal-100 border-teal-500">
            All Your Questions Answered
          </Badge>
          <h1
            id="faq-hero-heading"
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 text-balance"
          >
            Bond Cleaning FAQ Melbourne
          </h1>
          <p className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about bond cleaning, end of lease
            cleaning, costs, and guarantees in Melbourne — straight answers, no
            fluff.
          </p>
        </div>
      </section>

      {/* ── FAQ Content ── */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {FAQ_CATEGORIES.map(({ category, items }) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-6">
                <Badge className="bg-teal-100 text-teal-700 border-none text-sm px-4 py-1">
                  {category}
                </Badge>
                <div className="flex-1 h-px bg-teal-100" />
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {items.map(({ id, q, a }, idx) => {
                  const globalIdx =
                    FAQ_CATEGORIES.flatMap((c) => c.items).findIndex(
                      (i) => i.id === id,
                    ) + 1;
                  return (
                    <AccordionItem
                      key={id}
                      value={id}
                      className="border border-teal-100 rounded-xl overflow-hidden px-5"
                      data-ocid={`faq.item.${globalIdx || idx + 1}`}
                    >
                      <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-teal-600 hover:no-underline py-4 gap-4">
                        <span className="flex items-start gap-3">
                          <span className="shrink-0 bg-teal-100 text-teal-700 text-xs font-bold px-2 py-0.5 rounded-full mt-0.5">
                            {String(globalIdx || idx + 1).padStart(2, "0")}
                          </span>
                          {q}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 text-sm leading-relaxed pb-4 whitespace-pre-line">
                        {a}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-teal-50 border-t border-teal-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
            Our friendly team is happy to answer any question via WhatsApp or
            through our contact form. We usually respond within a few hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-8"
              data-ocid="faq.cta.primary_button"
            >
              <Link to="/contact">
                Ask Us Anything <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-2 rounded-lg transition-colors"
              data-ocid="faq.whatsapp.primary_button"
            >
              <Phone className="h-4 w-4" /> WhatsApp 0488 841 883
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

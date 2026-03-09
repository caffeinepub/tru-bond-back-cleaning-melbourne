export interface ContentBlock {
  heading: string;
  body: string;
}

export interface SuburbData {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  whyUs: string[];
  contentBlocks: ContentBlock[];
  closingCta: string;
}

export const SUBURBS: SuburbData[] = [
  {
    slug: "melbourne-cbd",
    name: "Melbourne CBD",
    title: "Bond Cleaning Melbourne CBD | Tru Bond Back Cleaning",
    metaDescription:
      "Need bond cleaning in Melbourne CBD? Tru Bond Back Cleaning cleans your apartment to real estate standards so you get your full bond back. Call 0488 841 883.",
    h1: "Bond Back Cleaning Melbourne CBD — Get Your Full Deposit Back",
    intro:
      "Moving out of a high-rise apartment in Melbourne CBD can feel stressful, especially when a strict property manager expects everything to be spotless. Tru Bond Back Cleaning works to the REIV end of lease checklist so you get your full bond back — no drama, no arguments.",
    whyUs: [
      "We follow the REIV end of lease checklist from top to bottom",
      "Our team specialises in high-rise and inner-city apartment cleans",
      "We offer a free re-clean if your agent raises any concerns",
      "All cleaners are fully insured and background-checked",
      "We fit tight move-out schedules — same-day bookings available",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Melbourne CBD Rental",
        body: "We clean every room and every surface in your CBD apartment. That includes the kitchen (oven, stovetop, rangehood, cupboards), all bathrooms (tiles, grout, vanity, toilet), bedrooms (skirting boards, wardrobes, light fittings), living areas, balconies, and windows inside and out. We even clean the laundry and any built-in storage. No corner gets skipped because property managers in the CBD check everything.",
      },
      {
        heading: "Why Melbourne CBD Renters Choose Tru Bond",
        body: "CBD property managers run strict final inspections. They use detailed checklists and they notice every smudge. Our cleaners know exactly what agents look for because we do hundreds of CBD cleans each year. We bring all our own equipment and eco-friendly products, so you don't need to do a thing. We work around your schedule, including weekends and after-hours, to make your move-out as easy as possible.",
      },
      {
        heading: "How to Book Your Melbourne CBD Bond Clean",
        body: "Booking is simple. First, call or WhatsApp us on 0488 841 883 to get a free quote — we'll ask a few quick questions about your apartment size and condition. Second, pick a date and time that works for you. Third, our team arrives on time, cleans everything to a professional standard, and leaves your apartment ready for inspection. If anything gets flagged, we come back for free.",
      },
    ],
    closingCta:
      "Call Tru Bond Back Cleaning today and let us handle your Melbourne CBD bond clean so you can focus on your new place.",
  },
  {
    slug: "southbank",
    name: "Southbank",
    title: "Bond Cleaning Southbank Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Looking for bond cleaning in Southbank Melbourne? Tru Bond Back Cleaning delivers a thorough end of lease clean with a 100% bond back guarantee. Book today.",
    h1: "End of Lease Cleaning Southbank — We Clean It Properly So You Don't Lose a Dollar",
    intro:
      "Southbank apartments sit right on the Yarra River and come with luxury finishes that landlords expect to see in perfect condition. Tru Bond Back Cleaning delivers a thorough end of lease clean with a 100% bond back guarantee so you walk away with every dollar you're owed.",
    whyUs: [
      "We specialise in Southbank riverside apartment cleans",
      "We protect luxury finishes — no harsh chemicals on delicate surfaces",
      "Free re-clean guarantee if your inspection doesn't pass",
      "Quick turnaround — we work fast without cutting corners",
      "Fully insured cleaners with professional-grade equipment",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Southbank Rental",
        body: "Southbank apartments feature premium finishes, so we treat every surface with care. We deep-clean the kitchen including the oven, rangehood, and all benchtops. We scrub bathrooms until the tiles and mirrors gleam. We clean all windows (inside and out), wipe down balconies, vacuum and mop all floors, and dust every surface from light fittings to skirting boards. We match the standard your property manager expects for luxury rentals.",
      },
      {
        heading: "Why Southbank Renters Choose Tru Bond",
        body: "Southbank property managers run very thorough inspections because the rental prices are high and landlords protect their assets. Our team knows how to clean glass balustrades, polished concrete floors, and designer kitchens without causing damage. We use the right products for each surface type. We've helped hundreds of Southbank renters pass their final inspection with zero disputes, and we're ready to help you too.",
      },
      {
        heading: "How to Book Your Southbank Bond Clean",
        body: "Getting started takes just a few minutes. First, contact us via WhatsApp or phone on 0488 841 883 and tell us about your apartment. Second, we give you a fixed price with no hidden extras and lock in a time that suits your move-out date. Third, our professional cleaners arrive on the day, complete the full clean, and you get your bond back. Simple, fast, and guaranteed.",
      },
    ],
    closingCta:
      "Reach out to Tru Bond Back Cleaning today and book your Southbank end of lease clean with complete confidence.",
  },
  {
    slug: "st-kilda",
    name: "St Kilda",
    title: "Bond Cleaning St Kilda Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Trusted bond cleaning in St Kilda Melbourne. Tru Bond Back Cleaning handles every inch of your rental — ovens, carpets, bathrooms and more. 100% bond guarantee.",
    h1: "Bond Back Cleaning St Kilda — Spotless Cleans for Beachside Rentals",
    intro:
      "St Kilda rentals see high foot traffic, beach sand tracked inside, and the wear that comes with vibrant beachside living. Tru Bond Back Cleaning tackles every bit of it — from sandy floors and salty window glass to kitchen grease — so your landlord hands back your bond without a fight.",
    whyUs: [
      "We know exactly what St Kilda agents look for during inspections",
      "We remove sand, salt residue, and beach-related grime thoroughly",
      "Free re-clean if the property manager raises any issue",
      "We handle party-flat and high-use rental clean-ups",
      "100% bond back guarantee on every clean we do",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your St Kilda Rental",
        body: "St Kilda flats and houses need a deep clean after months of beach living. We vacuum and mop all floors (including sandy tiles and carpets), clean the oven and kitchen thoroughly, scrub bathrooms from top to bottom, wipe down all walls and skirting boards, clean windows inside and out (including salt residue on glass), and tidy up outdoor areas and balconies. We bring all our own products and equipment so you don't have to organise a thing.",
      },
      {
        heading: "Why St Kilda Renters Choose Tru Bond",
        body: "High foot traffic and beach living can leave a rental looking rough by the time you move out. Real estate agents in St Kilda know what hard-lived-in looks like, and they check for it. Our cleaners are experienced at handling exactly this kind of clean. We use hot water extraction for carpets, industrial degreasers for kitchens, and mould-fighting solutions for bathrooms. We get the property looking like it did on move-in day.",
      },
      {
        heading: "How to Book Your St Kilda Bond Clean",
        body: "Booking is fast and easy. First, WhatsApp or call us on 0488 841 883 to describe your property. Second, we send you a fixed quote with no surprises. Third, our team arrives on your chosen date, cleans every surface to real estate standard, and you're done. If your agent spots anything we missed, we come back within 72 hours at no extra charge. That's our promise to every St Kilda renter.",
      },
    ],
    closingCta:
      "Contact Tru Bond Back Cleaning right now and get your St Kilda rental sparkling clean for your final inspection.",
  },
  {
    slug: "richmond",
    name: "Richmond",
    title: "Bond Cleaning Richmond Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Professional bond cleaning in Richmond Melbourne. Tru Bond Back Cleaning follows the REIV checklist so your landlord signs off without dispute. Get a free quote.",
    h1: "End of Lease Cleaning Richmond — Helping Richmond Renters Get Their Money Back",
    intro:
      "Richmond is full of beautiful Victorian terrace houses with period features like ornate skirting boards, picture rails, and original timber floors that need special care. Tru Bond Back Cleaning knows how to clean these homes properly so your landlord signs off and your full bond comes back to you.",
    whyUs: [
      "We specialise in Victorian terrace house cleans in Richmond",
      "We clean period features like ornate skirting boards and picture rails",
      "We follow the REIV end of lease checklist for every clean",
      "Free re-clean within 72 hours if your inspection doesn't pass",
      "Experienced cleaners who respect heritage home details",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Richmond Rental",
        body: "Richmond terrace houses have features that need extra attention. We clean ornate skirting boards and picture rails by hand, scrub original bathroom tiles, degrease the kitchen including the oven and rangehood, clean timber floors and carpets, wipe down all walls and ceilings for cobwebs, and clean windows inside and out. We also clean laundry areas, outdoor spaces, and any built-in wardrobes. Every surface gets the attention it deserves.",
      },
      {
        heading: "Why Richmond Renters Choose Tru Bond",
        body: "Richmond landlords take pride in their heritage properties and expect them returned in great condition. Our team understands period homes — we know which products to use on original timber floors, how to clean decorative cornicing without damage, and how to make old tiles shine again. We've completed hundreds of bond cleans in Richmond and understand the standard local agents expect. We make sure you don't lose a single dollar of your deposit.",
      },
      {
        heading: "How to Book Your Richmond Bond Clean",
        body: "Getting your Richmond rental cleaned is straightforward. First, call or WhatsApp us on 0488 841 883 and describe your property — mention any period features so we can plan accordingly. Second, we confirm a fixed price and book a time that fits your move-out date. Third, our team arrives, cleans everything on the REIV checklist, and leaves your terrace house spotless. You get your bond back. Done.",
      },
    ],
    closingCta:
      "Book Tru Bond Back Cleaning today for your Richmond terrace clean and walk away with your full bond in your pocket.",
  },
  {
    slug: "fitzroy",
    name: "Fitzroy",
    title: "Bond Cleaning Fitzroy Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Bond cleaning in Fitzroy Melbourne done right. Tru Bond Back Cleaning cleans heritage homes and modern apartments to pass every real estate inspection. Free quote.",
    h1: "Bond Back Cleaning Fitzroy — Clean Every Corner of Your Fitzroy Rental",
    intro:
      "Fitzroy is a mix of heritage terrace homes and stylish modern apartments, and both types need a detailed clean when you move out. Tru Bond Back Cleaning knows Fitzroy inside out — we clean every corner, every shelf, and every hidden spot so your real estate agent can't find a fault.",
    whyUs: [
      "We clean both heritage homes and modern apartments in Fitzroy",
      "Our cleaners pay attention to every detail — no surface gets skipped",
      "We follow the REIV end of lease checklist",
      "Free re-clean guarantee if your agent has any concerns",
      "Eco-friendly cleaning products safe for heritage surfaces",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Fitzroy Rental",
        body: "Whether you rent a Fitzroy heritage terrace or a modern apartment, we clean everything. In the kitchen, we degrease the oven, stovetop, and rangehood and wipe down all cupboards inside and out. In the bathrooms, we scrub tiles, grout, mirrors, and fixtures until they shine. We vacuum and mop all floors, clean skirting boards and picture rails, wipe walls, and clean all windows. We also clean laundry areas, balconies, and outdoor spaces. Nothing gets missed.",
      },
      {
        heading: "Why Fitzroy Renters Choose Tru Bond",
        body: "Fitzroy property managers see everything during their final inspection — they check inside cupboards, behind the toilet, on top of the rangehood, and under the fridge. Our cleaners know these inspection habits and clean accordingly. We bring professional-grade equipment and the right cleaning products for each surface type. Because we work to a detailed checklist, we rarely have re-cleans, which means your inspection passes the first time around.",
      },
      {
        heading: "How to Book Your Fitzroy Bond Clean",
        body: "Booking your Fitzroy clean takes only a few minutes. First, contact us on 0488 841 883 via WhatsApp or phone and tell us about your rental. Second, we give you a transparent fixed price and book your preferred date. Third, our team arrives fully equipped, cleans the whole property to real estate standard, and sends you a completion checklist. You hand the keys back with confidence knowing every corner is clean.",
      },
    ],
    closingCta:
      "Get in touch with Tru Bond Back Cleaning today and let us deep-clean your Fitzroy rental so you get every dollar of your bond back.",
  },
  {
    slug: "carlton",
    name: "Carlton",
    title: "Bond Cleaning Carlton Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Reliable bond cleaning in Carlton Melbourne. Tru Bond Back Cleaning helps students and professionals get their full bond back. Same-day bookings available.",
    h1: "End of Lease Cleaning Carlton — Bond Cleans for Carlton Students and Renters",
    intro:
      "Carlton is home to students, share-house renters, and young professionals, and moving out of a share house can be hectic when everyone is moving at once. Tru Bond Back Cleaning makes it easy — one team, one clean, one guaranteed result so everyone gets their share of the bond back.",
    whyUs: [
      "We specialise in share-house and student accommodation cleans",
      "One clean covers the whole property — no need to split tasks among housemates",
      "Same-day and next-day booking available for urgent move-outs",
      "Free re-clean if the property manager isn't satisfied",
      "Affordable fixed pricing — know your cost upfront",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Carlton Rental",
        body: "Carlton share houses and student apartments need a thorough clean after months of communal living. We clean all kitchens (including ovens, stovetops, rangehoods, and all cupboards), multiple bathrooms (scrubbing tiles, grout, vanities, and toilets), all bedrooms (wardrobes, floors, skirting boards), common living areas, and any outdoor spaces. We also clean fridges, laundry areas, and all windows inside and out. We cover the whole property in one visit.",
      },
      {
        heading: "Why Carlton Renters Choose Tru Bond",
        body: "Share houses accumulate a lot of grime across multiple bedrooms and a hard-used kitchen. Carlton property managers are experienced — they know what a share house looks like and they inspect accordingly. Our cleaners work as a team so we can cover large properties quickly without missing anything. We bring industrial-strength degreasers, carpet cleaning equipment, and all the tools needed to get a well-lived-in home back to inspection standard. Your whole group gets their bond back.",
      },
      {
        heading: "How to Book Your Carlton Bond Clean",
        body: "Booking is quick and easy. First, call or WhatsApp us on 0488 841 883 — tell us how many bedrooms and bathrooms your property has. Second, we give you a flat-rate price for the whole job. Third, our team arrives on your chosen date (even same-day if you need it), cleans every room, and leaves the place ready for the property manager's inspection. If anything needs attention, we come back within 72 hours for free.",
      },
    ],
    closingCta:
      "Call Tru Bond Back Cleaning today and let us sort your Carlton bond clean so your whole share house gets their money back.",
  },
  {
    slug: "south-yarra",
    name: "South Yarra",
    title: "Bond Cleaning South Yarra Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Premium bond cleaning in South Yarra Melbourne. Tru Bond Back Cleaning delivers white-glove cleaning for South Yarra's upscale rentals. 100% bond back guarantee.",
    h1: "Bond Back Cleaning South Yarra — White-Glove Cleaning for South Yarra Rentals",
    intro:
      "South Yarra attracts some of Melbourne's most upscale rentals, and the property managers there run detailed inspections that match the premium price tags. Tru Bond Back Cleaning delivers a white-glove standard of cleaning so your luxury rental passes inspection and your full bond comes back to you.",
    whyUs: [
      "We deliver premium white-glove cleaning for South Yarra's upscale market",
      "We understand the high standards that South Yarra agents expect",
      "We use products safe for luxury surfaces, stone benchtops, and designer fittings",
      "100% bond back guarantee on every clean",
      "Discreet, professional cleaners who respect your property",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your South Yarra Rental",
        body: "South Yarra rentals feature high-end finishes that need careful, thorough cleaning. We deep-clean stone or engineered stone benchtops with the right products, degrease ovens and rangehoods, clean all bathroom tiles and glass shower screens, polish mirrors and fixtures, vacuum and steam-clean carpets, clean all timber or polished concrete floors, and wipe down every surface from light fittings to skirting boards. We also clean balconies, windows inside and out, and all built-in wardrobes.",
      },
      {
        heading: "Why South Yarra Renters Choose Tru Bond",
        body: "In South Yarra, the gap between a clean that passes and a clean that doesn't is very small. Property managers here use detailed checklists and they check inside every cupboard, behind every appliance, and under every surface. Our cleaners know this standard and work to it every time. We have the right tools and products for premium finishes — no scratching stone benchtops or streaking glass shower screens. We've helped South Yarra renters recover thousands of dollars in bonds.",
      },
      {
        heading: "How to Book Your South Yarra Bond Clean",
        body: "Booking your South Yarra clean is simple. First, WhatsApp or call us on 0488 841 883 and tell us about your property — size, number of rooms, and any special surfaces like stone benchtops or polished floors. Second, we provide a fixed-price quote with no hidden costs. Third, our team arrives fully equipped, cleans to the highest standard, and you walk away with your bond. Premium service, guaranteed result.",
      },
    ],
    closingCta:
      "Contact Tru Bond Back Cleaning today and experience white-glove bond cleaning in South Yarra that gets results every time.",
  },
  {
    slug: "prahran",
    name: "Prahran",
    title: "Bond Cleaning Prahran Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Affordable bond cleaning in Prahran Melbourne. Tru Bond Back Cleaning takes care of every detail so your landlord can't find a fault. Book online today.",
    h1: "End of Lease Cleaning Prahran — We Make Your Prahran Rental Sparkle",
    intro:
      "Prahran has a great mix of older-style apartments and newer developments, and both need a proper end of lease clean to pass the landlord's inspection. Tru Bond Back Cleaning covers every detail — old or new property — so your landlord signs the condition report and you get your full bond back.",
    whyUs: [
      "We clean both old-style and modern Prahran properties with equal care",
      "We take care of every detail so nothing gets flagged at inspection",
      "Affordable fixed pricing — no hidden fees or surprise extras",
      "Free re-clean if the property manager finds any issue",
      "Available 7 days a week including weekends and public holidays",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Prahran Rental",
        body: "From older brick apartments to contemporary units, we clean everything your property manager checks. We clean the kitchen from top to bottom — oven, stovetop, rangehood, benchtops, and all cupboards inside and out. We scrub bathrooms until every tile, mirror, and fixture is spotless. We vacuum and mop all floors, clean skirting boards and walls, dust light fittings, and clean all windows inside and out. Outdoor areas, laundry rooms, and balconies are all included.",
      },
      {
        heading: "Why Prahran Renters Choose Tru Bond",
        body: "Prahran is a competitive suburb and property managers there have high expectations. They know the neighbourhood well and they know what clean looks like. Our team has cleaned hundreds of Prahran rentals — we know which areas agents focus on and we make sure nothing gets missed. We use professional-grade equipment and the right products for each surface. We're affordable, reliable, and we stand behind our work with a free re-clean guarantee.",
      },
      {
        heading: "How to Book Your Prahran Bond Clean",
        body: "Booking is simple and fast. First, contact us on 0488 841 883 via phone or WhatsApp and describe your rental. Second, we provide a clear fixed price and confirm your booking date. Third, our cleaners arrive on time, clean every surface to real estate standard, and you hand back the keys knowing the job is done properly. If your property manager has any concerns, we return within 72 hours at no cost to you.",
      },
    ],
    closingCta:
      "Book Tru Bond Back Cleaning today and let us make your Prahran rental sparkle for the final inspection.",
  },
  {
    slug: "toorak",
    name: "Toorak",
    title: "Bond Cleaning Toorak Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Expert bond cleaning in Toorak Melbourne. Tru Bond Back Cleaning works to the highest standards expected in Toorak's premium rental market. Get a quote today.",
    h1: "Bond Back Cleaning Toorak — Premium Cleans for Toorak's Finest Rentals",
    intro:
      "Toorak is Melbourne's most prestigious suburb, and the rental properties there demand the highest cleaning standard available. Tru Bond Back Cleaning works to the exacting expectations of Toorak landlords so your luxurious rental is returned in immaculate condition and your full bond comes straight back to you.",
    whyUs: [
      "We work to the premium standard Toorak landlords and agents expect",
      "We use products designed for luxury surfaces — marble, stone, and designer fittings",
      "Discreet, professional team that respects high-end properties",
      "100% bond back guarantee — free re-clean if any issue arises",
      "Fixed transparent pricing with no surprise costs",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Toorak Rental",
        body: "Toorak properties feature premium materials throughout, and we treat every surface with the care it deserves. We clean marble and stone benchtops with specialist products, deep-clean ovens and luxury appliances, scrub designer bathrooms (including glass shower screens and feature tiles), polish timber floors, vacuum plush carpets, clean all windows inside and out, and wipe down everything from cornicing to skirting boards. We also clean garages, outdoor entertaining areas, and any cellar spaces.",
      },
      {
        heading: "Why Toorak Renters Choose Tru Bond",
        body: "In Toorak, a poor-quality bond clean can cost you thousands. Landlords here are meticulous and their agents conduct thorough, detailed inspections. Our team understands this market — we bring specialist products for delicate surfaces, we work carefully and methodically, and we don't leave until every square metre meets the expected standard. We protect your bond and our reputation by doing the job properly the first time.",
      },
      {
        heading: "How to Book Your Toorak Bond Clean",
        body: "Booking your Toorak clean is easy. First, call or WhatsApp us on 0488 841 883 and tell us about your property — including any special surfaces or features that need attention. Second, we give you a fixed-price quote and book your preferred date. Third, our premium cleaning team arrives fully equipped, cleans everything to the highest standard, and your property is ready for inspection. Your bond comes back. Guaranteed.",
      },
    ],
    closingCta:
      "Contact Tru Bond Back Cleaning today for a premium bond clean in Toorak that meets the highest standard in Melbourne.",
  },
  {
    slug: "brunswick",
    name: "Brunswick",
    title: "Bond Cleaning Brunswick Melbourne | Tru Bond Back Cleaning",
    metaDescription:
      "Trusted bond cleaning in Brunswick Melbourne. Tru Bond Back Cleaning helps Brunswick renters pass their final inspection and get every dollar of their bond back.",
    h1: "End of Lease Cleaning Brunswick — Helping Brunswick Renters Get Their Full Bond Back",
    intro:
      "Brunswick is a lively suburb full of share houses, warehouse apartments, and creative rentals that need a solid clean when lease time is up. Tru Bond Back Cleaning helps Brunswick renters pass their final inspection and recover every dollar of their bond — no stress, no hassle.",
    whyUs: [
      "We clean warehouse apartments, share houses, and terrace homes in Brunswick",
      "We know the Brunswick rental market and what local agents expect",
      "Affordable fixed pricing — great value for share house cleans",
      "Free re-clean guarantee so you always pass your inspection",
      "Eco-friendly products safe for open-plan warehouse-style spaces",
    ],
    contentBlocks: [
      {
        heading: "What We Clean in Your Brunswick Rental",
        body: "Brunswick rentals come in all shapes and sizes — from terrace houses to converted warehouse apartments. We clean kitchens (including ovens, stovetops, rangehoods, and all cupboards), all bathrooms and toilets, every bedroom (wardrobes, floors, and skirting boards), living areas, and laundry rooms. We vacuum all carpets, mop all hard floors, wipe all windows inside and out, and clean any outdoor or courtyard areas. Large open-plan spaces are no problem for our experienced team.",
      },
      {
        heading: "Why Brunswick Renters Choose Tru Bond",
        body: "Brunswick landlords know their properties inside out, and local agents are thorough. Warehouse apartments have large floor areas and industrial features that need careful cleaning — exposed brickwork, polished concrete floors, and high ceilings all require the right approach. Our cleaners are experienced with the full range of Brunswick property types. We bring the right tools for every surface and we don't rush the job. You get your bond back and your landlord gets a clean property.",
      },
      {
        heading: "How to Book Your Brunswick Bond Clean",
        body: "Booking your Brunswick clean is straightforward. First, contact us on 0488 841 883 via WhatsApp or phone and tell us about your property type — share house, warehouse apartment, or terrace home. Second, we give you a fair fixed price and confirm your date. Third, our team arrives fully prepared, cleans the entire property to real estate standard, and leaves you ready to hand back the keys. If your property manager has any concerns, we return for free within 72 hours.",
      },
    ],
    closingCta:
      "Reach out to Tru Bond Back Cleaning today and let us sort your Brunswick bond clean so you get every dollar back.",
  },
];

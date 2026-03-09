import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Leaf,
  Shield,
  Users,
} from "lucide-react";
import { useEffect } from "react";

function PageMeta() {
  useEffect(() => {
    document.title =
      "About Tru Bond Back Cleaning Melbourne | Our Story & Team";
    const desc = document.querySelector('meta[name="description"]');
    if (desc)
      desc.setAttribute(
        "content",
        "Learn about Tru Bond Back Cleaning Melbourne — our story, values, and the team of professional cleaners dedicated to helping Melbourne renters get their full bond back.",
      );
  }, []);
  return null;
}

const VALUES = [
  {
    icon: Shield,
    title: "Integrity & Transparency",
    desc: "We give you a clear, itemised quote upfront. What we quote is what you pay — no hidden charges, no surprise extras after the job.",
  },
  {
    icon: Award,
    title: "Quality You Can See",
    desc: "We hold ourselves to the same standard real estate agents use at inspection. If it doesn't pass their checklist, it doesn't pass ours.",
  },
  {
    icon: Users,
    title: "People First",
    desc: "Moving out is stressful. We work around your schedule, communicate clearly, and make the experience as smooth as possible for you.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Approach",
    desc: "We use biodegradable, non-toxic cleaning products wherever possible. They're safe for your family, pets, and Melbourne's waterways.",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Marcus Chen",
    role: "Founder & Lead Technician",
    bio: "Marcus started Tru Bond Back Cleaning after years working in real estate. He saw firsthand how often renters lost bond money over preventable cleaning issues — so he built a company dedicated to fixing that.",
  },
  {
    name: "Priya Nair",
    role: "Operations Manager",
    bio: "Priya manages all bookings, scheduling, and customer communication. She's the reason your booking goes smoothly and your job is completed exactly when you need it.",
  },
  {
    name: "David Santos",
    role: "Senior Carpet Technician",
    bio: "David is our carpet expert with over 8 years of experience in steam extraction and stain treatment. There's no carpet stain he hasn't seen — and fixed.",
  },
  {
    name: "Sophie Williams",
    role: "Head of Quality Assurance",
    bio: "Sophie conducts our post-clean quality checks, making sure every property meets real estate inspection standards before the team leaves. She's our last line of defence for your bond.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta />

      {/* ── Hero ── */}
      <section
        className="bg-gradient-to-br from-teal-900 to-teal-700 py-20 px-4"
        aria-labelledby="about-hero-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-teal-600 text-teal-100 border-teal-500">
            Our Story
          </Badge>
          <h1
            id="about-hero-heading"
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 text-balance"
          >
            Melbourne's Bond Back Cleaning Specialists
          </h1>
          <p className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto">
            We started Tru Bond Back Cleaning because we believe every renter
            deserves to get their full bond back — without the stress, without
            the arguments, and without the nasty surprises.
          </p>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="py-20 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/assets/generated/about-team.dim_800x500.jpg"
                alt="Tru Bond Back Cleaning Melbourne team of professional cleaners"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
                Who We Are
              </Badge>
              <h2
                id="story-heading"
                className="font-display text-3xl font-bold text-gray-900 mb-5"
              >
                Built by Renters, for Renters
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Tru Bond Back Cleaning Melbourne was founded with one simple
                  goal: to help Melbourne renters get their full bond back
                  without the stress. We know how hard it is to coordinate a
                  move — new property, removalists, utilities, change of address
                  — while also trying to leave your current property spotlessly
                  clean.
                </p>
                <p>
                  Our founder Marcus Chen spent years working in real estate
                  management in Melbourne. He watched hundreds of tenants lose
                  hundreds of dollars — sometimes thousands — from their bonds
                  over cleaning issues that could have been easily avoided with
                  the right professional help. He saw firsthand what real estate
                  agents actually look for during final inspections, and he used
                  that knowledge to build Tru Bond Back Cleaning.
                </p>
                <p>
                  Today, our team of certified cleaners has helped over 2,500
                  Melbourne renters across suburbs including Richmond, St Kilda,
                  Carlton, South Yarra, Fitzroy, Prahran, Toorak, and Brunswick.
                  We follow the REIV cleaning checklist — the same list real
                  estate agents use — so nothing gets missed and your inspection
                  goes smoothly.
                </p>
                <p>
                  We are fully insured, police-checked, and committed to
                  delivering results that speak for themselves. Our 98% bond
                  back success rate is the product of hard work, the right
                  products, and a genuine commitment to doing the job properly
                  every single time.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "2,500+ Happy Customers",
                  "98% Bond Back Rate",
                  "10+ Years Experience",
                  "Fully Insured",
                ].map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 bg-teal-50 border border-teal-100 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Values ── */}
      <section
        className="py-20 section-gradient"
        aria-labelledby="values-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              What We Stand For
            </Badge>
            <h2
              id="values-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            >
              Our Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              These aren't just words on a wall. They're the standards we hold
              ourselves to on every single job.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <Card
                key={title}
                className="border border-teal-100 shadow-sm card-hover"
              >
                <CardContent className="p-6">
                  <div className="bg-teal-100 rounded-xl p-3 w-fit mb-4">
                    <Icon className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 bg-white" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-3 bg-teal-100 text-teal-700 border-none">
              The People Behind the Clean
            </Badge>
            <h2
              id="team-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            >
              Meet Our Team
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Every team member is background-checked, fully trained, and
              genuinely committed to delivering results.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map(({ name, role, bio }) => (
              <Card
                key={name}
                className="border border-teal-100 shadow-sm card-hover"
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                    <span className="font-display font-bold text-xl text-teal-700">
                      {name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-lg mb-0.5">
                    {name}
                  </h3>
                  <p className="text-teal-600 text-xs font-semibold mb-3">
                    {role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">{bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guarantee Section ── */}
      <section
        className="py-16 bg-teal-600"
        aria-labelledby="guarantee-heading"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="guarantee-badge inline-block rounded-2xl px-8 py-4 text-center mb-6 font-bold text-2xl">
            100% Bond Back Guarantee
          </div>
          <h2
            id="guarantee-heading"
            className="font-display text-3xl font-bold text-white mb-4"
          >
            We Stand Behind Every Clean We Do
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            If your property manager or landlord identifies any cleaning issue
            related to our work within 72 hours of our clean, we'll return and
            fix it at absolutely no cost to you. That's our guarantee.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-teal-700 hover:bg-teal-50 font-bold px-8"
            data-ocid="about.cta.primary_button"
          >
            <Link to="/contact">
              Book Your Bond Clean <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

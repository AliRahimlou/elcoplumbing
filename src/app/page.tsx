import React from "react";
import LeadForm from "@/components/LeadForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import HeroSection from "@/components/HeroSection";
import TrustBadges from "@/components/TrustBadges";
import StatsBand from "@/components/StatsBand";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsBlock from "@/components/TestimonialsBlock";
import {
  EmergencyIcon,
  DrainIcon,
  WaterHeaterIcon,
  SewerLineIcon,
  PipeRepairIcon,
  ToiletFaucetIcon,
  GarbageDisposalIcon,
  InspectionIcon,
} from "@/components/icons/PlumbingIcons";

const services: { title: string; description: string; icon: React.ReactNode }[] = [
  {
    title: "Emergency Plumbing Repair",
    description: "24/7 emergency plumbing service in Marietta, GA. Burst pipes, major leaks, sewer backups — we respond fast.",
    icon: <EmergencyIcon />,
  },
  {
    title: "Drain Cleaning",
    description: "Professional drain cleaning and clog removal for kitchens, bathrooms, and main sewer lines in the Marietta area.",
    icon: <DrainIcon />,
  },
  {
    title: "Water Heater Installation & Repair",
    description: "Expert water heater installation, repair, and replacement. Tank and tankless options available.",
    icon: <WaterHeaterIcon />,
  },
  {
    title: "Sewer Line Repair",
    description: "Advanced sewer line inspection, repair, and replacement using trenchless technology. Serving Marietta and surrounding areas.",
    icon: <SewerLineIcon />,
  },
  {
    title: "Pipe Repair & Replacement",
    description: "Fix leaky, broken, or corroded pipes. Re-piping services for older homes in Cobb County and beyond.",
    icon: <PipeRepairIcon />,
  },
  {
    title: "Toilet & Faucet Repair",
    description: "Toilet installation, faucet repair, and fixture upgrades. Quality brands and professional installation.",
    icon: <ToiletFaucetIcon />,
  },
  {
    title: "Garbage Disposal Repair",
    description: "Garbage disposal installation, repair, and replacement. Same-day service available in Marietta, GA.",
    icon: <GarbageDisposalIcon />,
  },
  {
    title: "Plumbing Inspection",
    description: "Comprehensive plumbing inspections for homebuyers and property owners. Camera inspection available.",
    icon: <InspectionIcon />,
  },
];

const serviceAreas = [
  "Marietta", "Kennesaw", "Roswell", "Alpharetta", "Smyrna", "Acworth",
  "Woodstock", "Canton", "Dallas", "Powder Springs", "Austell", "Douglasville",
  "Sandy Springs", "Dunwoody", "Brookhaven", "Decatur", "Tucker", "Lawrenceville",
  "Duluth", "Suwanee", "Johns Creek", "Cumming", "Holly Springs", "Ball Ground",
  "Cartersville", "Rome", "Gainesville", "Athens", "Covington", "Conyers",
];

export default function Home() {
  const homepageFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What plumbing services do you offer in Marietta, GA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ELCO Plumbing provides comprehensive plumbing services including emergency plumbing repair, drain cleaning, water heater installation and repair, sewer line repair, pipe repair, toilet and faucet repair, garbage disposal repair, and plumbing inspections throughout Marietta, GA and surrounding areas.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer emergency plumbing service in Marietta?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! ELCO Plumbing offers 24/7 emergency plumbing service in Marietta, GA and within a 50-mile radius. Call (678) 772-1218 for immediate assistance.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a plumber cost in Marietta, GA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Plumbing costs vary by service type. ELCO Plumbing offers free estimates and upfront pricing with no hidden fees.",
        },
      },
      {
        "@type": "Question",
        name: "What areas do you serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We serve Marietta, Kennesaw, Roswell, Alpharetta, Smyrna, Acworth, Woodstock, Sandy Springs, Dunwoody, and all communities within 50 miles of Marietta, GA 30066.",
        },
      },
      {
        "@type": "Question",
        name: "Are you a licensed plumber in Georgia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, ELCO Plumbing is fully licensed, bonded, and insured in the state of Georgia.",
        },
      },
    ],
  };

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <main className="pb-16 md:pb-0">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Trust Badges */}
        <TrustBadges />

        {/* 3. Stats Band */}
        <StatsBand />

        {/* 4. Services Grid */}
        <section
          className="bg-off-white py-20 px-4"
          id="services"
          aria-labelledby="services-heading"
        >
          <div className="max-w-6xl mx-auto">
            <h2
              id="services-heading"
              className="font-display text-3xl md:text-4xl font-bold text-text-primary text-center"
            >
              Professional Plumbing Services in Marietta, GA
            </h2>
            <p className="text-text-body max-w-2xl mx-auto text-center mt-3 mb-12">
              From emergency repairs to routine maintenance, ELCO Plumbing provides comprehensive plumbing
              solutions for homes and businesses throughout the greater Marietta area.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Why Choose Us */}
        <WhyChooseUs />

        {/* 6. Testimonials */}
        <TestimonialsBlock />

        {/* 7. Lead Form */}
        <section
          className="bg-navy py-20 px-4"
          id="get-quote"
          aria-labelledby="quote-heading"
        >
          <div className="max-w-2xl mx-auto">
            <h2
              id="quote-heading"
              className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-3"
            >
              Request a Free Plumbing Quote
            </h2>
            <p className="text-text-muted-inv text-center mb-10 max-w-xl mx-auto">
              Fill out the form below and we&apos;ll get back to you within minutes.
            </p>

            {/* Urgency badge */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="inline-flex items-center gap-2 bg-copper/20 border border-copper/40 text-amber text-sm font-semibold px-4 py-2 rounded-full">
                Emergency? Call now — (678) 772-1218
              </span>
            </div>

            <LeadForm />
          </div>
        </section>

        {/* 8. Service Areas */}
        <section
          className="bg-off-white py-20 px-4"
          id="areas"
          aria-labelledby="areas-heading"
        >
          <div className="max-w-6xl mx-auto">
            <h2
              id="areas-heading"
              className="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-4"
            >
              Plumbing Service Areas — 50 Mile Radius from Marietta, GA
            </h2>
            <p className="text-text-body text-center mb-8 max-w-2xl mx-auto">
              ELCO Plumbing proudly serves Marietta and all surrounding
              communities within a 50-mile radius. If you need a plumber, we&apos;re here.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {serviceAreas.map((area) => (
                <a
                  key={area}
                  href={`/plumber/${area.toLowerCase().replace(/\s+/g, "-")}`}
                  className="bg-white border border-border text-text-body text-sm font-medium px-4 py-2 rounded-full hover:border-copper hover:text-copper hover:shadow-sm transition-all duration-150 min-h-[36px] inline-flex items-center"
                >
                  {area}, GA
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section
          className="bg-white py-20 px-4"
          id="faq"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-3xl mx-auto">
            <h2
              id="faq-heading"
              className="font-display text-3xl md:text-4xl font-bold text-text-primary text-center mb-10"
            >
              Frequently Asked Questions — Plumbing Services Marietta GA
            </h2>

            <div>
              <details className="group border-b border-border last:border-b-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-text-primary font-semibold font-display text-base md:text-lg select-none gap-4">
                  <span>What plumbing services do you offer in Marietta, GA?</span>
                  <svg
                    className="w-5 h-5 text-copper shrink-0 transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <div className="pb-5 text-text-body text-sm leading-relaxed pr-8">
                  ELCO Plumbing provides comprehensive plumbing services including emergency plumbing repair, drain cleaning,
                  water heater installation and repair, sewer line repair, pipe repair and replacement, toilet and faucet
                  repair, garbage disposal repair, and plumbing inspections throughout Marietta, GA and surrounding areas.
                </div>
              </details>

              <details className="group border-b border-border last:border-b-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-text-primary font-semibold font-display text-base md:text-lg select-none gap-4">
                  <span>Do you offer emergency plumbing service in Marietta?</span>
                  <svg
                    className="w-5 h-5 text-copper shrink-0 transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <div className="pb-5 text-text-body text-sm leading-relaxed pr-8">
                  Yes! ELCO Plumbing offers 24/7 emergency plumbing service in Marietta, GA and within a 50-mile radius.
                  We understand that plumbing emergencies can&apos;t wait. Call (678) 772-1218 for immediate assistance.
                </div>
              </details>

              <details className="group border-b border-border last:border-b-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-text-primary font-semibold font-display text-base md:text-lg select-none gap-4">
                  <span>How much does a plumber cost in Marietta, GA?</span>
                  <svg
                    className="w-5 h-5 text-copper shrink-0 transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <div className="pb-5 text-text-body text-sm leading-relaxed pr-8">
                  Plumbing costs vary by service type. ELCO Plumbing offers free estimates and upfront pricing with no hidden fees.
                  We are competitively priced and offer the best value for professional plumbing services in the Marietta area.
                </div>
              </details>

              <details className="group border-b border-border last:border-b-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-text-primary font-semibold font-display text-base md:text-lg select-none gap-4">
                  <span>What areas do you serve?</span>
                  <svg
                    className="w-5 h-5 text-copper shrink-0 transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <div className="pb-5 text-text-body text-sm leading-relaxed pr-8">
                  We serve Marietta, Kennesaw, Roswell, Alpharetta, Smyrna, Acworth, Woodstock, Sandy Springs, Dunwoody,
                  and all communities within 50 miles of our location at 2520 Ruger Dr NE, Marietta, GA 30066.
                </div>
              </details>

              <details className="group border-b border-border last:border-b-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-text-primary font-semibold font-display text-base md:text-lg select-none gap-4">
                  <span>Are you a licensed plumber in Georgia?</span>
                  <svg
                    className="w-5 h-5 text-copper shrink-0 transition-transform duration-200 group-open:rotate-180"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </summary>
                <div className="pb-5 text-text-body text-sm leading-relaxed pr-8">
                  Yes, ELCO Plumbing is fully licensed, bonded, and insured in the state of Georgia.
                  Our plumbers are trained professionals with years of experience in residential and commercial plumbing.
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

const serviceData: Record<string, { title: string; h1: string; description: string; content: string }> = {
  "emergency-plumbing": {
    title: "Emergency Plumbing Repair Marietta GA",
    h1: "Emergency Plumbing Repair in Marietta, GA",
    description: "24/7 emergency plumbing service in Marietta, GA. Burst pipes, major leaks, sewer backups. ELCO Plumbing responds fast. Call (678) 772-1218 now!",
    content: "When a plumbing emergency strikes, every minute counts. ELCO Plumbing Electric, HVAC, Plumbing provides 24/7 emergency plumbing repair service throughout Marietta, GA and the surrounding 50-mile area. Whether you're dealing with a burst pipe, severe water leak, sewer backup, or any other urgent plumbing issue, our licensed plumbers are ready to respond immediately. We carry fully stocked trucks to handle most emergency repairs on the first visit. Don't let a plumbing emergency cause thousands in water damage — call ELCO Plumbing at (678) 772-1218 for immediate help.",
  },
  "drain-cleaning": {
    title: "Drain Cleaning Service Marietta GA",
    h1: "Professional Drain Cleaning in Marietta, GA",
    description: "Expert drain cleaning and clog removal in Marietta, GA. Kitchen, bathroom, and main line drain cleaning by ELCO Plumbing. Call (678) 772-1218.",
    content: "Slow drains and stubborn clogs are no match for ELCO Plumbing's professional drain cleaning service. We use advanced hydro-jetting and snake equipment to clear even the toughest blockages in kitchen drains, bathroom drains, floor drains, and main sewer lines. Serving Marietta, GA and all of Cobb County, our drain cleaning experts can diagnose the root cause of your drainage problems and provide lasting solutions. Regular drain maintenance can prevent costly backups and extend the life of your plumbing system.",
  },
  "water-heater": {
    title: "Water Heater Installation & Repair Marietta GA",
    h1: "Water Heater Installation & Repair in Marietta, GA",
    description: "Water heater installation, repair, and replacement in Marietta, GA. Tank and tankless options. ELCO Plumbing - call (678) 772-1218.",
    content: "No hot water? ELCO Plumbing provides expert water heater installation, repair, and replacement services in Marietta, GA. We work with all major brands and offer both traditional tank and modern tankless water heater options. Our licensed plumbers can diagnose water heater issues quickly and provide upfront pricing before any work begins. Whether you need a simple repair or a complete water heater replacement, ELCO Plumbing delivers fast, reliable service backed by our satisfaction guarantee.",
  },
  "sewer-repair": {
    title: "Sewer Line Repair Marietta GA",
    h1: "Sewer Line Repair & Replacement in Marietta, GA",
    description: "Sewer line repair, replacement, and inspection in Marietta, GA. Trenchless sewer technology. ELCO Plumbing - call (678) 772-1218.",
    content: "Sewer line problems require expert attention. ELCO Plumbing offers comprehensive sewer line repair, replacement, and inspection services using the latest camera inspection and trenchless technology. We can identify sewer line issues including tree root intrusion, pipe collapse, and blockages without destructive excavation. Serving Marietta, GA and surrounding areas, we provide permanent sewer solutions with minimal disruption to your property.",
  },
  "pipe-repair": {
    title: "Pipe Repair & Replacement Marietta GA",
    h1: "Pipe Repair & Replacement in Marietta, GA",
    description: "Pipe repair, replacement, and re-piping services in Marietta, GA. Fix leaks, corroded pipes. ELCO Plumbing - call (678) 772-1218.",
    content: "Leaky, corroded, or damaged pipes can cause significant water damage and increase your utility bills. ELCO Plumbing provides professional pipe repair and replacement services throughout Marietta, GA. Whether you need a single pipe fixed or a complete whole-house re-piping, our experienced plumbers deliver quality workmanship. We handle copper, PEX, PVC, and all types of piping materials. Older homes in Cobb County may need re-piping to meet current codes and improve water quality.",
  },
};

const slugs = Object.keys(serviceData);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceData[slug];
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: service.title,
      description: service.description,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceData[slug];

  if (!service) {
    return (
      <>
        <Header />
        <main className="py-20 text-center">
          <h1 className="text-3xl font-bold">Service Not Found</h1>
        </main>
        <Footer />
      </>
    );
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Plumber",
      name: "ELCO Plumbing",
      telephone: "+16787721218",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2520 Ruger Dr NE",
        addressLocality: "Marietta",
        addressRegion: "GA",
        postalCode: "30066",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "247",
      },
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: { "@type": "GeoCoordinates", latitude: 33.9762, longitude: -84.4888 },
      geoRadius: "80467",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://elcoplumbing.com" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://elcoplumbing.com/#services" },
      { "@type": "ListItem", position: 3, name: service.h1, item: `https://elcoplumbing.com/services/${slug}` },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        <section
          className="bg-navy text-white py-16 px-4"
          style={{
            background:
              "linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-mid) 68%, #041126 100%)",
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{service.h1}</h1>
            <p className="text-xl text-text-muted-inv mb-6">
              ELCO Plumbing — Licensed & Insured
            </p>
            <a
              href="tel:+16787721218"
              className="inline-block bg-copper hover:bg-copper-hover text-white font-bold py-3 px-8 rounded-lg text-xl transition-colors"
            >
              Call Now: (678) 772-1218
            </a>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-text-body leading-relaxed mb-8">{service.content}</p>
            <div className="bg-copper-light border border-border rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-navy mb-2">Why Choose ELCO Plumbing?</h2>
              <ul className="list-disc space-y-2 pl-5 text-text-body">
                <li>Licensed & insured plumbers</li>
                <li>Upfront pricing with no hidden fees</li>
                <li>Same-day service available</li>
                <li>Satisfaction guaranteed</li>
                <li>Serving a 50-mile radius from Marietta, GA</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-off-white" id="get-quote">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">
              Get a Free {service.title.split(" Marietta")[0]} Quote
            </h2>
            <p className="text-text-body text-center mb-8">
              Fill out the form below for a free estimate.
            </p>
            <LeadForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

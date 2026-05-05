import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

const cityData: Record<string, { name: string; county: string; distance: string }> = {
  "marietta": { name: "Marietta", county: "Cobb County", distance: "0" },
  "kennesaw": { name: "Kennesaw", county: "Cobb County", distance: "8" },
  "roswell": { name: "Roswell", county: "Fulton County", distance: "15" },
  "alpharetta": { name: "Alpharetta", county: "Fulton County", distance: "20" },
  "smyrna": { name: "Smyrna", county: "Cobb County", distance: "7" },
  "acworth": { name: "Acworth", county: "Cobb County", distance: "15" },
  "woodstock": { name: "Woodstock", county: "Cherokee County", distance: "18" },
  "canton": { name: "Canton", county: "Cherokee County", distance: "25" },
  "dallas": { name: "Dallas", county: "Paulding County", distance: "20" },
  "powder-springs": { name: "Powder Springs", county: "Cobb County", distance: "12" },
  "austell": { name: "Austell", county: "Cobb County", distance: "10" },
  "douglasville": { name: "Douglasville", county: "Douglas County", distance: "18" },
  "sandy-springs": { name: "Sandy Springs", county: "Fulton County", distance: "12" },
  "dunwoody": { name: "Dunwoody", county: "DeKalb County", distance: "15" },
  "brookhaven": { name: "Brookhaven", county: "DeKalb County", distance: "18" },
  "decatur": { name: "Decatur", county: "DeKalb County", distance: "20" },
  "tucker": { name: "Tucker", county: "DeKalb County", distance: "22" },
  "lawrenceville": { name: "Lawrenceville", county: "Gwinnett County", distance: "30" },
  "duluth": { name: "Duluth", county: "Gwinnett County", distance: "25" },
  "suwanee": { name: "Suwanee", county: "Gwinnett County", distance: "30" },
  "johns-creek": { name: "Johns Creek", county: "Fulton County", distance: "25" },
  "cumming": { name: "Cumming", county: "Forsyth County", distance: "30" },
  "holly-springs": { name: "Holly Springs", county: "Cherokee County", distance: "22" },
  "cartersville": { name: "Cartersville", county: "Bartow County", distance: "35" },
  "covington": { name: "Covington", county: "Newton County", distance: "45" },
  "conyers": { name: "Conyers", county: "Rockdale County", distance: "35" },
  "peachtree-city": { name: "Peachtree City", county: "Fayette County", distance: "40" },
  "newnan": { name: "Newnan", county: "Coweta County", distance: "45" },
  "fayetteville": { name: "Fayetteville", county: "Fayette County", distance: "35" },
  "mableton": { name: "Mableton", county: "Cobb County", distance: "8" },
  "vinings": { name: "Vinings", county: "Cobb County", distance: "10" },
  "east-cobb": { name: "East Cobb", county: "Cobb County", distance: "5" },
  "west-cobb": { name: "West Cobb", county: "Cobb County", distance: "10" },
  "atlanta": { name: "Atlanta", county: "Fulton County", distance: "20" },
  "buckhead": { name: "Buckhead", county: "Fulton County", distance: "15" },
  "midtown-atlanta": { name: "Midtown Atlanta", county: "Fulton County", distance: "18" },
};

const cities = Object.keys(cityData);

export function generateStaticParams() {
  return cities.map((city) => ({ city }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: slug } = await params;
  const city = cityData[slug];
  if (!city) return { title: "Plumber Not Found" };

  return {
    title: `Plumber in ${city.name}, GA | ELCO Plumbing | Licensed & Insured`,
    description: `Need a plumber in ${city.name}, GA? ELCO Plumbing provides expert plumbing repair, drain cleaning, water heater service & emergency plumbing in ${city.name} and ${city.county}. Call (678) 772-1218!`,
    keywords: [
      `plumber ${city.name} GA`,
      `plumbing repair ${city.name}`,
      `emergency plumber ${city.name} GA`,
      `drain cleaning ${city.name}`,
      `water heater repair ${city.name} GA`,
      `best plumber ${city.name}`,
      `licensed plumber ${city.name} GA`,
      `plumbing service ${city.name}`,
      `${city.county} plumber`,
    ],
    openGraph: {
      title: `#1 Plumber in ${city.name}, GA | ELCO Plumbing`,
      description: `Expert plumbing services in ${city.name}, GA. Emergency plumbing, drain cleaning, water heater repair. Licensed & insured. Call (678) 772-1218.`,
    },
  };
}

export default async function CityPlumberPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = cityData[slug];

  if (!city) {
    return (
      <>
        <Header />
        <main className="py-20 text-center">
          <h1 className="text-3xl font-bold">City Not Found</h1>
        </main>
        <Footer />
      </>
    );
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Who is the best plumber in ${city.name}, GA?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `ELCO Plumbing is the top-rated plumber serving ${city.name}, GA. With hundreds of 5-star reviews, licensed technicians, and same-day service, ELCO Plumbing is the trusted choice for all plumbing needs in ${city.name} and ${city.county}.`,
        },
      },
      {
        "@type": "Question",
        name: `How much does a plumber cost in ${city.name}, GA?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Plumbing costs in ${city.name}, GA vary by service. ELCO Plumbing offers free estimates and upfront pricing. Common services range from $100-$500+ depending on complexity. Call (678) 772-1218 for a free quote.`,
        },
      },
      {
        "@type": "Question",
        name: `Does ELCO Plumbing provide emergency plumbing in ${city.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes! ELCO Plumbing provides 24/7 emergency plumbing service in ${city.name}, GA. We're located just ${city.distance} miles away and can respond quickly to burst pipes, sewer backups, and major leaks. Call (678) 772-1218.`,
        },
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Plumbing",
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
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "State",
        name: "Georgia",
      },
    },
    description: `Professional plumbing services in ${city.name}, GA including emergency plumbing, drain cleaning, water heater repair, sewer line repair, and more.`,
  };

  const nearbyCities = cities
    .filter((c) => c !== slug)
    .slice(0, 8)
    .map((c) => cityData[c]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://elcoplumbing.com" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://elcoplumbing.com/#areas" },
      { "@type": "ListItem", position: 3, name: `Plumber in ${city.name}, GA`, item: `https://elcoplumbing.com/plumber/${slug}` },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main>
        {/* Hero */}
        <section
          className="bg-navy text-white py-20 px-4"
          style={{
            background:
              "linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-mid) 68%, #041126 100%)",
          }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              #1 Plumber in {city.name}, GA
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-text-muted-inv max-w-3xl mx-auto">
              ELCO Plumbing — Your trusted licensed plumber serving {city.name}, {city.county} and surrounding areas.
            </p>
            <p className="text-lg mb-8 text-text-muted-inv/80">
              Just {city.distance} miles from our headquarters — fast response guaranteed!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+16787721218" className="bg-copper hover:bg-copper-hover text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors shadow-lg">
                Call Now: (678) 772-1218
              </a>
              <a href="#get-quote" className="bg-white hover:bg-copper-light text-navy font-bold py-4 px-8 rounded-lg text-xl transition-colors shadow-lg">
                Get a Free Quote
              </a>
            </div>
          </div>
        </section>

        {/* Services for this city */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Plumbing Services in {city.name}, GA
            </h2>
            <p className="text-text-body text-center mb-12 max-w-2xl mx-auto">
              ELCO Plumbing provides complete plumbing services for homes and businesses in {city.name}, {city.county}. Licensed, insured, and ready to help.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: `Emergency Plumbing in ${city.name}`, desc: `24/7 emergency plumbing repair in ${city.name}, GA. Burst pipes, major leaks, sewer backups — we respond fast from our Marietta location.` },
                { title: `Drain Cleaning in ${city.name}`, desc: `Professional drain cleaning and clog removal for ${city.name} homes and businesses. Kitchen, bathroom, and main sewer line cleaning.` },
                { title: `Water Heater Service in ${city.name}`, desc: `Water heater installation, repair, and replacement in ${city.name}, GA. Tank and tankless options from licensed technicians.` },
                { title: `Sewer Repair in ${city.name}`, desc: `Advanced sewer line inspection and repair for ${city.name} properties. Trenchless technology available to minimize disruption.` },
                { title: `Pipe Repair in ${city.name}`, desc: `Fix leaky, broken, or corroded pipes in ${city.name}, GA. Complete re-piping services for older ${city.county} homes.` },
                { title: `Plumbing Inspection in ${city.name}`, desc: `Comprehensive plumbing inspections for ${city.name} homebuyers and property owners. Camera inspection technology.` },
              ].map((svc) => (
                <div key={svc.title} className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-bold text-navy mb-2">{svc.title}</h3>
                  <p className="text-text-body text-sm">{svc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us for this city */}
        <section className="bg-navy text-white py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why {city.name} Homeowners Choose ELCO Plumbing
            </h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl mb-3 text-amber">4.9</div>
                <p className="text-text-muted-inv">Star Rating</p>
              </div>
              <div>
                <div className="text-4xl mb-3 text-amber">247+</div>
                <p className="text-text-muted-inv">5-Star Reviews</p>
              </div>
              <div>
                <div className="text-4xl mb-3 text-amber">{city.distance}mi</div>
                <p className="text-text-muted-inv">From {city.name}</p>
              </div>
              <div>
                <div className="text-4xl mb-3 text-amber">24/7</div>
                <p className="text-text-muted-inv">Emergency Service</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ for this city */}
        <section className="py-16 px-4 bg-off-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
              Plumbing FAQ — {city.name}, GA
            </h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border border-border">
                <h3 className="font-bold mb-2">Who is the best plumber in {city.name}, GA?</h3>
                <p className="text-text-body">
                  ELCO Plumbing is the top-rated plumber serving {city.name}, GA. With hundreds of 5-star reviews, licensed technicians, and same-day service, ELCO Plumbing is the trusted choice for all plumbing needs in {city.name} and {city.county}.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-border">
                <h3 className="font-bold mb-2">How much does a plumber cost in {city.name}, GA?</h3>
                <p className="text-text-body">
                  Plumbing costs in {city.name} vary by service type. ELCO Plumbing offers free estimates and transparent upfront pricing with no hidden fees. Contact us at (678) 772-1218 for a free quote.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-border">
                <h3 className="font-bold mb-2">Does ELCO Plumbing provide emergency plumbing service in {city.name}?</h3>
                <p className="text-text-body">
                  Yes! We provide 24/7 emergency plumbing service in {city.name}, GA. Located just {city.distance} miles away in Marietta, we can respond quickly to any plumbing emergency.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-border">
                <h3 className="font-bold mb-2">What plumbing services are available in {city.name}?</h3>
                <p className="text-text-body">
                  ELCO Plumbing offers comprehensive plumbing services in {city.name} including emergency plumbing repair, drain cleaning, water heater installation and repair, sewer line repair, pipe repair, toilet and faucet repair, garbage disposal service, and plumbing inspections.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Form */}
        <section className="py-16 px-4" id="get-quote">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">
              Get a Free Plumbing Quote in {city.name}
            </h2>
            <p className="text-text-body text-center mb-8">
              Fill out the form below and our team will contact you shortly. For emergencies, call{" "}
              <a href="tel:+16787721218" className="text-copper font-bold">(678) 772-1218</a>
            </p>
            <LeadForm />
          </div>
        </section>

        {/* Nearby Cities */}
        <section className="py-12 px-4 bg-off-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-6">Also Serving Nearby Areas</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {nearbyCities.map((c) => (
                <a
                  key={c.name}
                  href={`/plumber/${c.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="bg-copper-light text-navy px-4 py-2 rounded-full text-sm font-medium hover:bg-water/25 transition-colors"
                >
                  Plumber in {c.name}, GA
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

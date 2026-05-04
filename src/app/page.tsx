import LeadForm from "@/components/LeadForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    title: "Emergency Plumbing Repair",
    description: "24/7 emergency plumbing service in Marietta, GA. Burst pipes, major leaks, sewer backups — we respond fast.",
    icon: "🚨",
  },
  {
    title: "Drain Cleaning",
    description: "Professional drain cleaning and clog removal for kitchens, bathrooms, and main sewer lines in the Marietta area.",
    icon: "🔧",
  },
  {
    title: "Water Heater Installation & Repair",
    description: "Expert water heater installation, repair, and replacement. Tank and tankless options available.",
    icon: "🔥",
  },
  {
    title: "Sewer Line Repair",
    description: "Advanced sewer line inspection, repair, and replacement using trenchless technology. Serving Marietta and surrounding areas.",
    icon: "🏗️",
  },
  {
    title: "Pipe Repair & Replacement",
    description: "Fix leaky, broken, or corroded pipes. Re-piping services for older homes in Cobb County and beyond.",
    icon: "🔩",
  },
  {
    title: "Toilet & Faucet Repair",
    description: "Toilet installation, faucet repair, and fixture upgrades. Quality brands and professional installation.",
    icon: "🚿",
  },
  {
    title: "Garbage Disposal Repair",
    description: "Garbage disposal installation, repair, and replacement. Same-day service available in Marietta, GA.",
    icon: "♻️",
  },
  {
    title: "Plumbing Inspection",
    description: "Comprehensive plumbing inspections for homebuyers and property owners. Camera inspection available.",
    icon: "🔍",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }} />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              #1 Plumbing Repair & Service<br />
              <span className="text-yellow-400">in Marietta, GA</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-blue-100 max-w-3xl mx-auto">
              ELCO Plumbing — Your trusted licensed plumber serving
              Marietta and all of Cobb County. Fast response, fair pricing, guaranteed work.
            </p>
            <p className="text-lg mb-8 text-blue-200">
              Serving a 50-mile radius from 2520 Ruger Dr NE, Marietta, GA 30066
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+16787721218"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-8 rounded-lg text-xl transition-colors shadow-lg"
              >
                Call Now: (678) 772-1218
              </a>
              <a
                href="#get-quote"
                className="bg-white hover:bg-gray-100 text-blue-900 font-bold py-4 px-8 rounded-lg text-xl transition-colors shadow-lg"
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="bg-gray-50 py-8 px-4 border-b">
          <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-8 text-center text-gray-700">
            <div className="flex items-center gap-2">
              <span className="text-3xl">✅</span>
              <span className="font-semibold">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl">⭐</span>
              <span className="font-semibold">4.9/5 Rating (247+ Reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl">⚡</span>
              <span className="font-semibold">Same-Day Service</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl">💰</span>
              <span className="font-semibold">Free Estimates</span>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 px-4" id="services">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Professional Plumbing Services in Marietta, GA
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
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

        {/* Why Choose Us */}
        <section className="bg-blue-900 text-white py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Marietta Chooses ELCO Plumbing
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="text-xl font-bold mb-2">Top-Rated Plumber</h3>
                <p className="text-blue-200">
                  Consistently rated the best plumber in Marietta, GA with hundreds of 5-star reviews
                  from satisfied customers across Cobb County.
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">⏰</div>
                <h3 className="text-xl font-bold mb-2">Fast Response Time</h3>
                <p className="text-blue-200">
                  Emergency plumbing problems can&apos;t wait. We offer same-day service and
                  24/7 emergency response for urgent plumbing issues.
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">💯</div>
                <h3 className="text-xl font-bold mb-2">Satisfaction Guaranteed</h3>
                <p className="text-blue-200">
                  Every job backed by our satisfaction guarantee. Upfront pricing with no hidden fees.
                  Licensed, bonded, and fully insured.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Form Section */}
        <section className="py-16 px-4 bg-gray-50" id="get-quote">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Request a Free Plumbing Quote
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Fill out the form below and we&apos;ll get back to you within minutes. Emergency? Call us directly at{" "}
              <a href="tel:+16787721218" className="text-blue-600 font-bold">(678) 772-1218</a>
            </p>
            <LeadForm />
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-16 px-4" id="areas">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Plumbing Service Areas — 50 Mile Radius from Marietta, GA
            </h2>
            <p className="text-gray-600 text-center mb-8">
              ELCO Plumbing proudly serves Marietta and all surrounding
              communities within a 50-mile radius. If you need a plumber, we&apos;re here.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {serviceAreas.map((area) => (
                <a
                  key={area}
                  href={`/plumber/${area.toLowerCase().replace(/\s+/g, "-")}`}
                  className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                >
                  {area}, GA
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section for SEO */}
        <section className="py-16 px-4 bg-gray-50" id="faq">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
              Frequently Asked Questions — Plumbing Services Marietta GA
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold mb-2">What plumbing services do you offer in Marietta, GA?</h3>
                <p className="text-gray-600">
                  ELCO Plumbing provides comprehensive plumbing services including emergency plumbing repair, drain cleaning,
                  water heater installation and repair, sewer line repair, pipe repair and replacement, toilet and faucet
                  repair, garbage disposal repair, and plumbing inspections throughout Marietta, GA and surrounding areas.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Do you offer emergency plumbing service in Marietta?</h3>
                <p className="text-gray-600">
                  Yes! ELCO Plumbing offers 24/7 emergency plumbing service in Marietta, GA and within a 50-mile radius.
                  We understand that plumbing emergencies can&apos;t wait. Call (678) 772-1218 for immediate assistance.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">How much does a plumber cost in Marietta, GA?</h3>
                <p className="text-gray-600">
                  Plumbing costs vary by service type. ELCO Plumbing offers free estimates and upfront pricing with no hidden fees.
                  We are competitively priced and offer the best value for professional plumbing services in the Marietta area.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">What areas do you serve?</h3>
                <p className="text-gray-600">
                  We serve Marietta, Kennesaw, Roswell, Alpharetta, Smyrna, Acworth, Woodstock, Sandy Springs, Dunwoody,
                  and all communities within 50 miles of our location at 2520 Ruger Dr NE, Marietta, GA 30066.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Are you a licensed plumber in Georgia?</h3>
                <p className="text-gray-600">
                  Yes, ELCO Plumbing is fully licensed, bonded, and insured in the state of Georgia.
                  Our plumbers are trained professionals with years of experience in residential and commercial plumbing.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import { TrophyIcon, ClockIcon, BadgeCheckIcon } from "@/components/icons/PlumbingIcons";

const reasons = [
  {
    icon: <TrophyIcon className="w-8 h-8" />,
    title: "Top-Rated in Marietta",
    body: "Consistently rated #1 in Cobb County with hundreds of 5-star reviews from homeowners across Marietta, Kennesaw, and Smyrna.",
  },
  {
    icon: <ClockIcon className="w-8 h-8" />,
    title: "Same-Day Emergency Response",
    body: "Plumbing emergencies can’t wait. We dispatch within the hour, 24 hours a day, 7 days a week — including holidays.",
  },
  {
    icon: <BadgeCheckIcon className="w-8 h-8" />,
    title: "Satisfaction Guaranteed",
    body: "Every job backed by our workmanship guarantee. Upfront pricing, no hidden fees, fully licensed and insured in Georgia.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="bg-navy py-20 px-4 relative overflow-hidden"
      aria-label="Why choose ELCO Plumbing"
    >
      {/* Blueprint grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-30" aria-hidden="true">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="why-grid"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeOpacity="0.04"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#why-grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white text-center mb-12">
          Why Marietta Chooses ELCO Plumbing
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="text-center p-8 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-copper/20 flex items-center justify-center text-amber mx-auto mb-5">
                {reason.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-text-muted-inv leading-relaxed text-sm">{reason.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

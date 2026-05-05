import { StarIcon } from "@/components/icons/PlumbingIcons";

const testimonials = [
  {
    name: "Jennifer Hollis",
    location: "Marietta, GA",
    initials: "JH",
    quote:
      "ELCO had a plumber at my house within two hours of my call. The technician was professional, explained everything clearly, and fixed our burst pipe the same afternoon. I wouldn't call anyone else.",
  },
  {
    name: "Marcus Webb",
    location: "Kennesaw, GA",
    initials: "MW",
    quote:
      "Used ELCO for a full water heater replacement. The quote was fair, the work was spotless, and they even cleaned up better than they found it. Five stars without hesitation.",
  },
  {
    name: "Denise Trammell",
    location: "Smyrna, GA",
    initials: "DT",
    quote:
      "Our main drain backed up on a Sunday evening. ELCO picked up immediately and had someone out within the hour. The pricing was transparent and the job was done right the first time.",
  },
];

export default function TestimonialsBlock() {
  return (
    <section
      className="bg-surface-alt py-20 px-4"
      aria-label="Customer testimonials"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-bold text-text-primary mb-4 text-center">
          What Our Customers Say
        </h2>
        <p className="text-text-body text-center mb-12">
          Hundreds of 5-star reviews from homeowners across Marietta and Cobb County.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col"
            >
              {/* Star row */}
              <div
                className="flex gap-1 text-amber mb-4"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-text-body text-sm leading-relaxed flex-1 mb-5 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Reviewer */}
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <div
                  className="w-10 h-10 rounded-full bg-copper-light flex items-center justify-center text-copper font-bold font-display text-sm"
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

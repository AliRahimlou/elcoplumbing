export default function HeroSection() {
  return (
    <section
      className="bg-navy relative overflow-hidden"
      aria-label="Hero"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radial gradient warm glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(200,117,51,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Blueprint grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="hero-grid"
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
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 md:py-32 text-center">
        {/* Eyebrow chip */}
        <div className="inline-flex max-w-full items-center justify-center gap-2 bg-copper/20 text-amber text-[11px] sm:text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6 border border-copper/30 text-center">
          Marietta&apos;s Most Trusted Plumber
        </div>

        {/* H1 */}
        <h1 className="font-display text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          <span className="block sm:inline">Expert Plumbing</span>
          <span className="block sm:inline"> Repair &amp; Service</span><br />
          <span className="text-amber">in Marietta, GA</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-text-muted-inv max-w-2xl mx-auto mb-3">
          ELCO Plumbing — licensed, bonded, and insured. Fast response, fair pricing, and guaranteed
          workmanship across Cobb County and beyond.
        </p>

        {/* Address line */}
        <p className="text-sm text-text-muted-inv/70 mb-10">
          2520 Ruger Dr NE, Marietta, GA 30066 · Serving 50-mile radius
        </p>

        {/* CTA pair */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <a
            href="tel:+16787721218"
            className="w-full max-w-[320px] sm:w-auto sm:max-w-none justify-center bg-copper hover:bg-copper-hover text-white font-bold font-display py-4 px-5 sm:px-8 rounded-xl text-base sm:text-lg transition-colors shadow-lg min-h-[56px] flex items-center gap-2"
            aria-label="Call ELCO Plumbing at (678) 772-1218"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.4 2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.07 6.07l.97-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Call Now: (678) 772-1218
          </a>
          <a
            href="#get-quote"
            className="w-full max-w-[320px] sm:w-auto sm:max-w-none justify-center bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold font-display py-4 px-5 sm:px-8 rounded-xl text-base sm:text-lg transition-colors min-h-[56px] flex items-center"
          >
            Get a Free Quote
          </a>
        </div>

        {/* Trust strip */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 text-xs text-text-muted-inv font-medium">
          <span className="flex items-center gap-1.5">Licensed &amp; Insured</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 bg-copper rounded-full inline-block" aria-hidden="true" />
            4.9 Star Rating
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 bg-copper rounded-full inline-block" aria-hidden="true" />
            Same-Day Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 bg-copper rounded-full inline-block" aria-hidden="true" />
            Free Estimates
          </span>
        </div>
      </div>
    </section>
  );
}

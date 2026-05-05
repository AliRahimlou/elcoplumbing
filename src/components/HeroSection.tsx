import Image from "next/image";

export default function HeroSection() {
  const services = ["Plumbing", "Drain cleaning", "Water restoration"];

  return (
    <section
      className="relative overflow-hidden bg-navy text-white"
      aria-label="Hero"
      style={{
        background:
          "linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-mid) 58%, #041126 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full opacity-25"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="hero-water-lines"
              x="0"
              y="0"
              width="180"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M-20 68 C 36 22, 92 22, 148 68 S 260 114, 316 68"
                fill="none"
                stroke="var(--color-water)"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-water-lines)" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-px bg-water/50" />
      </div>

      <div className="relative z-10 mx-auto grid min-w-0 max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-20">
        <div className="order-1 min-w-0 lg:order-2">
          <div
            className="mx-auto"
            style={{ width: "min(500px, calc(100vw - 2rem))" }}
          >
            <Image
              src="/images/elco-cover.png"
              alt="ELCO Plumbing badge with plumbers, water graphics, services, and phone number"
              width={1040}
              height={1040}
              priority
              sizes="(max-width: 640px) 86vw, (max-width: 1024px) 420px, 500px"
              className="h-auto w-full max-w-full rounded-lg border-4 border-white bg-white shadow-2xl shadow-black/35"
            />
          </div>
        </div>

        <div className="order-2 min-w-0 text-center lg:order-1 lg:text-left">
          <div className="mb-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-water/35 bg-water/15 px-3 py-1 text-center text-[11px] font-semibold uppercase tracking-widest text-water sm:text-xs">
            If water runs through it, we do it.
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            ELCO Plumbing
            <span className="block text-amber">Marietta, GA</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-text-muted-inv md:text-xl lg:mx-0">
            Licensed, bonded, and insured plumbers for emergency repairs, drain cleaning,
            and water restoration across Cobb County and the 50-mile service area.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
            {services.map((service) => (
              <span
                key={service}
                className="inline-flex min-h-[34px] items-center whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-4 text-sm font-bold text-white"
              >
                {service}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sm text-text-muted-inv/80">
            2520 Ruger Dr NE, Marietta, GA 30066
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="tel:+16787721218"
              className="flex min-h-[56px] w-full max-w-[320px] items-center justify-center gap-2 rounded-lg bg-copper px-5 py-4 font-display text-base font-bold text-white shadow-lg shadow-black/25 transition-colors hover:bg-copper-hover sm:w-auto sm:max-w-none sm:px-8 sm:text-lg whitespace-nowrap"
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
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.4 2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.07 6.07l.97-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Now: (678) 772-1218
            </a>
            <a
              href="#get-quote"
              className="flex min-h-[56px] w-full max-w-[320px] items-center justify-center rounded-lg border border-water/40 bg-white/10 px-5 py-4 font-display text-base font-bold text-white transition-colors hover:bg-white/20 sm:w-auto sm:max-w-none sm:px-8 sm:text-lg whitespace-nowrap"
            >
              Get a Free Quote
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 text-left text-sm font-medium text-text-muted-inv sm:flex sm:flex-wrap lg:justify-start">
            <span>Licensed &amp; Insured</span>
            <span>4.9 Star Rating</span>
            <span>Same-Day Available</span>
            <span>Free Estimates</span>
          </div>
        </div>
      </div>
    </section>
  );
}

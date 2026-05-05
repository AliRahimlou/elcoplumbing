import Link from "next/link";

function WrenchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="bg-navy text-text-muted-inv py-16 px-4"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Logo + contact column */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-copper">
              <WrenchIcon />
            </span>
            <h3 className="font-display text-base font-semibold text-white">ELCO Plumbing</h3>
          </div>
          <p className="text-sm leading-relaxed mb-1">2520 Ruger Dr NE</p>
          <p className="text-sm leading-relaxed mb-2">Marietta, GA 30066</p>
          <p className="text-sm mb-4">
            <a
              href="tel:+16787721218"
              className="text-amber font-bold hover:text-white transition-colors"
              aria-label="Call ELCO Plumbing at (678) 772-1218"
            >
              (678) 772-1218
            </a>
          </p>
          <p className="text-sm">Licensed &amp; Insured | Serving 50-mile radius</p>
        </div>

        {/* Services column */}
        <div>
          <h4 className="font-display text-base font-semibold text-white mb-4">Plumbing Services</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services/emergency-plumbing" className="hover:text-white transition-colors">
                Emergency Plumbing Repair
              </Link>
            </li>
            <li>
              <Link href="/services/drain-cleaning" className="hover:text-white transition-colors">
                Drain Cleaning
              </Link>
            </li>
            <li>
              <Link href="/services/water-heater" className="hover:text-white transition-colors">
                Water Heater Installation
              </Link>
            </li>
            <li>
              <Link href="/services/sewer-repair" className="hover:text-white transition-colors">
                Sewer Line Repair
              </Link>
            </li>
            <li>
              <Link href="/services/pipe-repair" className="hover:text-white transition-colors">
                Pipe Repair &amp; Replacement
              </Link>
            </li>
          </ul>
        </div>

        {/* Service areas column */}
        <div>
          <h4 className="font-display text-base font-semibold text-white mb-4">Service Areas</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/plumber/marietta" className="hover:text-white transition-colors">
                Plumber in Marietta, GA
              </Link>
            </li>
            <li>
              <Link href="/plumber/kennesaw" className="hover:text-white transition-colors">
                Plumber in Kennesaw, GA
              </Link>
            </li>
            <li>
              <Link href="/plumber/roswell" className="hover:text-white transition-colors">
                Plumber in Roswell, GA
              </Link>
            </li>
            <li>
              <Link href="/plumber/alpharetta" className="hover:text-white transition-colors">
                Plumber in Alpharetta, GA
              </Link>
            </li>
            <li>
              <Link href="/plumber/smyrna" className="hover:text-white transition-colors">
                Plumber in Smyrna, GA
              </Link>
            </li>
            <li>
              <Link href="/plumber/sandy-springs" className="hover:text-white transition-colors">
                Plumber in Sandy Springs, GA
              </Link>
            </li>
            <li>
              <Link href="/plumber/atlanta" className="hover:text-white transition-colors">
                Plumber in Atlanta, GA
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto border-t border-border-dark mt-10 pt-6 text-center text-xs text-text-muted-inv/60">
        <p>&copy; {new Date().getFullYear()} ELCO Plumbing. All rights reserved.</p>
        <p className="mt-2 text-text-muted-inv/40">
          Plumber Marietta GA | Plumbing Repair Marietta | Emergency Plumber Marietta GA | Drain Cleaning Marietta
        </p>
      </div>
    </footer>
  );
}

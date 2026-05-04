import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-4">ELCO Plumbing</h3>
          <p className="text-sm mb-2">2520 Ruger Dr NE</p>
          <p className="text-sm mb-2">Marietta, GA 30066</p>
          <p className="text-sm mb-4">
            <a href="tel:+16787721218" className="text-yellow-400 hover:text-yellow-300 font-bold">
              (678) 772-1218
            </a>
          </p>
          <p className="text-sm">Licensed & Insured | Serving 50-mile radius</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Plumbing Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services/emergency-plumbing" className="hover:text-white transition-colors">Emergency Plumbing Repair</Link></li>
            <li><Link href="/services/drain-cleaning" className="hover:text-white transition-colors">Drain Cleaning</Link></li>
            <li><Link href="/services/water-heater" className="hover:text-white transition-colors">Water Heater Installation</Link></li>
            <li><Link href="/services/sewer-repair" className="hover:text-white transition-colors">Sewer Line Repair</Link></li>
            <li><Link href="/services/pipe-repair" className="hover:text-white transition-colors">Pipe Repair & Replacement</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Service Areas</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/plumber/marietta" className="hover:text-white transition-colors">Plumber in Marietta, GA</Link></li>
            <li><Link href="/plumber/kennesaw" className="hover:text-white transition-colors">Plumber in Kennesaw, GA</Link></li>
            <li><Link href="/plumber/roswell" className="hover:text-white transition-colors">Plumber in Roswell, GA</Link></li>
            <li><Link href="/plumber/alpharetta" className="hover:text-white transition-colors">Plumber in Alpharetta, GA</Link></li>
            <li><Link href="/plumber/smyrna" className="hover:text-white transition-colors">Plumber in Smyrna, GA</Link></li>
            <li><Link href="/plumber/sandy-springs" className="hover:text-white transition-colors">Plumber in Sandy Springs, GA</Link></li>
            <li><Link href="/plumber/atlanta" className="hover:text-white transition-colors">Plumber in Atlanta, GA</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-700 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} ELCO Plumbing. All rights reserved.</p>
        <p className="mt-2 text-gray-500">
          Plumber Marietta GA | Plumbing Repair Marietta | Emergency Plumber Marietta GA | Drain Cleaning Marietta
        </p>
      </div>
    </footer>
  );
}

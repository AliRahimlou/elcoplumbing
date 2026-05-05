import { ShieldCheckIcon, StarIcon, BoltIcon, TagIcon } from "@/components/icons/PlumbingIcons";

const badges = [
  {
    icon: <ShieldCheckIcon />,
    label: "Licensed & Insured",
    sub: "Fully bonded in GA",
  },
  {
    icon: <StarIcon className="w-6 h-6 text-amber" />,
    label: "4.9 / 5 Rating",
    sub: "247+ verified reviews",
    starColor: true,
  },
  {
    icon: <BoltIcon />,
    label: "Same-Day Service",
    sub: "Call before noon",
  },
  {
    icon: <TagIcon />,
    label: "Free Estimates",
    sub: "No hidden fees",
  },
];

export default function TrustBadges() {
  return (
    <section
      className="bg-white border-y border-border py-8 px-4"
      aria-label="Trust badges"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {badges.map((badge) => (
          <div key={badge.label} className="flex flex-col items-center text-center gap-2 group">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 ${
                badge.starColor
                  ? "bg-copper-light text-amber group-hover:bg-copper group-hover:text-white"
                  : "bg-copper-light text-copper group-hover:bg-copper group-hover:text-white"
              }`}
            >
              {badge.icon}
            </div>
            <p className="text-sm font-semibold text-text-primary mt-1">{badge.label}</p>
            <p className="text-xs text-text-muted">{badge.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "247+", label: "5-Star Reviews" },
  { value: "50 mi", label: "Service Radius" },
  { value: "24/7", label: "Emergency Service" },
];

export default function StatsBand() {
  return (
    <section
      className="bg-copper py-12 px-4"
      aria-label="Company statistics"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-4xl md:text-5xl font-extrabold leading-none">
              {stat.value}
            </p>
            <p className="text-sm font-medium mt-2 text-white/80 uppercase tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

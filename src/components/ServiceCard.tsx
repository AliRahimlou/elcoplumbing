import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="relative bg-white rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer">
      {/* Copper top accent bar — expands on hover */}
      <div className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-copper transition-all duration-300 ease-out" aria-hidden="true" />

      {/* Card content */}
      <div className="p-6">
        {/* Icon circle */}
        <div className="w-12 h-12 rounded-full bg-copper-light flex items-center justify-center text-copper">
          {icon}
        </div>

        <h3 className="font-display text-lg font-bold text-text-primary mt-4 mb-2">
          {title}
        </h3>

        <p className="text-sm text-text-body leading-relaxed">{description}</p>

        <a
          href="#get-quote"
          className="inline-block mt-4 text-copper font-semibold text-sm hover:underline"
        >
          Request Service
          <span aria-hidden="true"> →</span>
        </a>
      </div>
    </div>
  );
}

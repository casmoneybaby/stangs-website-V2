"use client";

import { marqueeItems } from "@/data/siteData";

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <section
      aria-hidden
      className="bg-[var(--color-charred)] text-[var(--color-butcher)] border-y border-[var(--color-charred)] py-5 overflow-hidden"
    >
      <div className="marquee-track font-display font-bold">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="text-[clamp(1.6rem,3.5vw,2.8rem)] tracking-tight uppercase">
              {item}
            </span>
            <span className="text-[var(--color-stone)] text-3xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

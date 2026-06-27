"use client";

import { motion } from "framer-motion";
import { counterStory } from "@/data/siteData";

export default function Counter() {
  return (
    <section
      id="counter"
      className="relative bg-[var(--color-butcher)] py-24 md:py-36 border-b border-[var(--color-charred)]"
    >
      <div className="container-editorial grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Image first (editorial spread) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden border border-[var(--color-charred)]">
            <div
              className="absolute inset-0 bg-cover bg-center halftone"
              style={{
                backgroundImage: `url(${counterStory.image})`,
              }}
            />
            <div className="grain" />
          </div>
          {/* Caption block — sharp, below image */}
          <div className="mt-4 flex items-center justify-between border-t border-b border-[var(--color-charred)] py-3">
            <span className="eyebrow text-charred/70">
              Fig. {counterStory.overline.split(" ")[1]} · The Counter
            </span>
            <span className="font-mono text-[11px] text-charred/50">
              35°55′N · 122°32′W
            </span>
          </div>
          <p className="font-serif italic text-[14px] text-charred/60 mt-3 max-w-md">
            {counterStory.imageAlt}
          </p>
        </motion.div>

        {/* Story column */}
        <div className="lg:col-span-6 lg:pl-6">
          <div className="eyebrow text-[var(--color-oxblood)] mb-4">
            {counterStory.overline}
          </div>
          <h2 className="display-tight text-[clamp(2.4rem,5vw,4.2rem)] font-display font-extrabold mb-8">
            {counterStory.title}
          </h2>

          <div className="space-y-5 font-serif text-[17px] leading-[1.65] text-charred/90 max-w-xl">
            {counterStory.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Specs table */}
          <div className="mt-12 border-t border-[var(--color-charred)]">
            {counterStory.specs.map((s) => (
              <div
                key={s.label}
                className="grid grid-cols-12 gap-4 py-4 border-b border-charred/60"
              >
                <span className="col-span-5 eyebrow text-charred/60">
                  {s.label}
                </span>
                <span className="col-span-7 font-display font-semibold text-[16px]">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { buildSteps } from "@/data/siteData";

export default function Build() {
  return (
    <section
      id="build"
      className="relative bg-[var(--color-charred)] text-[var(--color-butcher)] py-24 md:py-36 border-b border-[var(--color-charred)]"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7">
            <div className="eyebrow text-[var(--color-stone)] mb-4">
              § The Order — Section 02
            </div>
            <h2 className="display-tight text-[clamp(2.8rem,7vw,5.6rem)] font-display font-extrabold">
              Build your
              <br />
              <span className="italic text-[var(--color-stone)]">dog.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6 max-w-xl font-serif text-[18px] text-butcher/80 leading-relaxed">
            <p>
              We don&apos;t hide the order. Pick the base, choose a bun, load the
              toppings, drizzle the sauce — then take a number.
            </p>
            <p className="mt-6 eyebrow text-butcher/50">
              Step 01 → 04
            </p>
          </div>
        </div>

        {/* Steps — extreme scale contrast */}
        <div className="border-t border-butcher/30">
          {buildSteps.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="grid lg:grid-cols-12 gap-6 lg:gap-10 py-10 md:py-14 border-b border-butcher/20 relative"
            >
              {/* Giant scale number */}
              <div className="lg:col-span-3 flex items-start">
                <span className="display-number text-[clamp(6rem,12vw,11rem)] text-butcher/15 leading-none">
                  {s.step}
                </span>
              </div>
              {/* Label / title */}
              <div className="lg:col-span-4 flex flex-col">
                <div className="eyebrow text-[var(--color-stone)] mb-3">{s.label}</div>
                <h3 className="display-loose font-display font-bold text-[clamp(1.6rem,3vw,2.6rem)]">
                  {s.title}
                </h3>
              </div>
              {/* Options list */}
              <div className="lg:col-span-5 flex flex-wrap gap-2 lg:pt-3">
                {s.options.map((o) => (
                  <span
                    key={o}
                    className="px-3 py-1.5 border border-butcher/40 hover:bg-[var(--color-stone)] hover:text-[var(--color-charred)] hover:border-[var(--color-stone)] transition-colors font-mono text-[12px] uppercase tracking-widest"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer rail */}
        <div className="mt-14 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 eyebrow text-butcher/50">
            Final Step
          </div>
          <div className="lg:col-span-8 font-serif italic text-[20px] text-[var(--color-butcher)] max-w-2xl">
            Take a number. Walk outside. Eat in the sun. Repeat next Tuesday.
          </div>
        </div>
      </div>
    </section>
  );
}

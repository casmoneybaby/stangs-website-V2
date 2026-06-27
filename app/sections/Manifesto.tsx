"use client";

import { motion } from "framer-motion";
import { manifesto } from "@/data/siteData";

export default function Manifesto() {
  return (
    <section className="relative bg-[var(--color-butcher)] py-24 md:py-36 border-b border-[var(--color-charred)]">
      <div className="container-editorial grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="eyebrow text-[var(--color-oxblood)] mb-4">
            § {manifesto.number} — {manifesto.overline}
          </div>
          <div className="display-number text-[clamp(6rem,15vw,12rem)] text-charred/12 select-none">
            {manifesto.number}
          </div>
          <div className="rule mt-4 max-w-[200px]" />
          <div className="mt-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-charred/30" />
            <span className="eyebrow text-charred/60">{manifesto.signature}</span>
          </div>
        </div>

        <div className="lg:col-span-8 max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="display-tight text-[clamp(2.4rem,5vw,4.4rem)] mb-10 font-display font-extrabold"
          >
            Hot dogs are small,{" "}
            <span className="italic text-[var(--color-oxblood)]">and they&apos;re the point</span>{" "}
            of lunch.
          </motion.h2>

          <div className="space-y-6 font-serif text-[19px] leading-[1.65] text-charred/90">
            {manifesto.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={i === 0 ? "dropcap" : ""}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

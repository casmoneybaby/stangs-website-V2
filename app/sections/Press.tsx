"use client";

import { motion } from "framer-motion";
import { pressQuotes } from "@/data/siteData";

export default function Press() {
  return (
    <section
      id="press"
      className="relative bg-[var(--color-parchment)] py-24 md:py-36 border-b border-[var(--color-charred)]"
    >
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7">
            <div className="eyebrow text-[var(--color-oxblood)] mb-4">
              § On the Record — Section 03
            </div>
            <h2 className="display-tight text-[clamp(2.4rem,5vw,4.4rem)] font-display font-extrabold">
              What the press
              <br />
              <span className="italic text-[var(--color-oxblood)]">is saying.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-6 max-w-md font-serif italic text-[16px] text-charred/70">
            Paraphrased from local press and review themes. Real coverage, real
            counter. (Owner-confirmed quotes pending.)
          </div>
        </div>

        <div className="grid lg:grid-cols-3 border-t border-[var(--color-charred)]">
          {pressQuotes.map((q, i) => (
            <motion.article
              key={q.publication}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`p-8 md:p-10 border-b border-[var(--color-charred)] ${
                i < pressQuotes.length - 1 ? "lg:border-r" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="eyebrow text-charred/60">
                  {q.publication}
                </span>
                <span className="font-mono text-[11px] text-charred/40">
                  §0{i + 1}
                </span>
              </div>
              <h3 className="display-loose font-display font-bold text-[clamp(1.4rem,1.8vw,1.8rem)] leading-tight mb-5 text-[var(--color-charred)]">
                {q.headline}
              </h3>
              <p className="font-serif italic text-[16px] leading-relaxed text-charred/85 before:content-['“'] after:content-['”'] before:text-[var(--color-oxblood)] before:font-display before:text-2xl before:mr-1">
                {q.excerpt}
              </p>
              <div className="mt-6 eyebrow text-charred/40">
                Read more →
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

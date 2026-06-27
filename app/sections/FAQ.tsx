"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/data/siteData";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-[var(--color-butcher)] py-24 md:py-36 border-b border-[var(--color-charred)]">
      <div className="container-editorial grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="eyebrow text-[var(--color-oxblood)] mb-4">
            § Section 06 — Common Qs
          </div>
          <h2 className="display-tight text-[clamp(2.4rem,5vw,4.2rem)] font-display font-extrabold">
            Frequently
            <br />
            <span className="italic text-[var(--color-oxblood)]">asked.</span>
          </h2>
          <p className="mt-6 font-serif italic text-[16px] text-charred/70 max-w-md">
            If it&apos;s not here, just call. We&apos;ll pick up.
          </p>
          <div className="mt-8">
            <a
              href="tel:+14152505613"
              className="btn-sharp btn-oxblood"
            >
              Call the counter
            </a>
          </div>
        </div>

        <div className="lg:col-span-8 border-t border-[var(--color-charred)]">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="border-b border-[var(--color-charred)]"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full py-6 md:py-7 flex items-start justify-between gap-6 text-left group"
                aria-expanded={open === i}
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-[12px] tracking-widest text-charred/50 pt-2 min-w-[36px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display-loose font-display font-bold text-[clamp(1.1rem,1.6vw,1.4rem)] leading-tight">
                    {f.q}
                  </span>
                </div>
                <span className="shrink-0 mt-1 text-[var(--color-oxblood)]">
                  {open === i ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-[56px] pr-2 pb-6 md:pb-7 max-w-3xl font-serif text-[17px] leading-relaxed text-charred/85">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

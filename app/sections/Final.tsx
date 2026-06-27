"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { final } from "@/data/siteData";

export default function Final() {
  return (
    <section className="relative bg-[var(--color-oxblood)] text-[var(--color-butcher)] py-24 md:py-36 overflow-hidden">
      <div className="grain" />
      {/* Background number */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="display-number text-[clamp(20rem,40vw,40rem)] text-butcher/8 leading-none select-none">
          S
        </span>
      </div>

      <div className="container-editorial relative">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="eyebrow text-[var(--color-stone)] mb-4">
              § {final.overline} — Section 07
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="display-tight text-[clamp(2.8rem,7vw,6rem)] font-display font-extrabold leading-[0.9]"
            >
              Hungry?
              <br />
              <span className="italic text-[var(--color-stone)]">
                Get on over.
              </span>
            </motion.h2>
            <p className="mt-8 font-serif text-[18px] md:text-[20px] text-butcher/90 max-w-xl leading-relaxed">
              {final.sub}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {final.buttons.map((b, i) => (
                <a
                  key={b.label}
                  href={b.href}
                  {...(b.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="btn-sharp !border-[var(--color-butcher)] !text-[var(--color-butcher)] hover:!bg-[var(--color-butcher)] hover:!text-[var(--color-oxblood)] flex items-center gap-2"
                >
                  {i === 0 && <MapPin size={16} />}
                  {i === 1 && <Phone size={16} />}
                  {b.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Closing manifesto */}
          <div className="lg:col-span-5 lg:pl-6 lg:pt-6">
            <div className="border border-butcher/30 p-8">
              <div className="eyebrow text-[var(--color-stone)] mb-4">
                Hours of Operation
              </div>
              <div className="divide-y divide-butcher/30">
                {[
                  ["Mon – Thu", "Lunch + Early Dinner"],
                  ["Fri – Sat", "Open Late"],
                  ["Sunday", "Lunch Service"],
                ].map(([d, t]) => (
                  <div key={d} className="py-3 flex items-center justify-between gap-4">
                    <span className="font-display font-bold text-[16px]">{d}</span>
                    <span className="font-serif italic text-[15px] text-butcher/80">
                      {t}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-serif italic text-[14px] text-butcher/70">
                Hours vary by season. Call ahead for today&apos;s window.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

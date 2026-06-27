"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin, Phone } from "lucide-react";
import { hero, business } from "@/data/siteData";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] pt-20 md:pt-24 overflow-hidden bg-[var(--color-butcher)]"
    >
      {/* Background photo: hot dog macro, masked into a brutalist block */}
      <div className="absolute right-0 top-[64px] md:top-0 bottom-0 w-[55%] md:w-[60%] lg:w-[62%] z-0">
        <div
          className="absolute inset-0 bg-cover bg-center halftone"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1612392061787-2d078b3e573a?auto=format&fit=crop&w=1600&q=85')",
          }}
        />
        {/* Editorial halftone block: solid color overlaying photo edge */}
        <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-[var(--color-butcher)]" />
        {/* Bottom shadow line */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-[var(--color-charred)]" />
      </div>

      {/* Grain overlay */}
      <div className="grain z-10" />

      {/* Editorial grid baseline — visible 1px rules */}
      <div className="absolute inset-y-0 left-[6%] right-[6%] pointer-events-none z-[5] hidden lg:block">
        <div className="rule-vertical absolute left-0 top-0 bottom-0" />
        <div className="rule-vertical absolute right-0 top-0 bottom-0" />
      </div>

      {/* Content */}
      <div className="container-editorial relative z-20 grid lg:grid-cols-12 gap-10 min-h-[calc(100svh-5rem)] pt-12 md:pt-16 lg:pt-24 pb-24">
        <div className="lg:col-span-7 flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="eyebrow text-[var(--color-oxblood)]">
              Stang&apos;s · {business.locationLine}
            </span>
            <span className="hidden md:inline-block h-px w-12 bg-[var(--color-charred)]" />
            <span className="eyebrow text-charred/60">{hero.overline}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="display-tight text-[clamp(3rem,8.5vw,8rem)] font-display font-extrabold text-charred"
          >
            Built like a
            <br />
            <span className="italic text-oxblood">steeped-in</span>{" "}
            tradition.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 max-w-xl font-serif text-[17px] md:text-[19px] leading-relaxed text-charred/85"
          >
            {hero.body}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href={hero.primaryCta.href} className="btn-sharp btn-oxblood">
              {hero.primaryCta.label}
              <MapPin size={16} />
            </a>
            <a href={hero.secondaryCta.href} className="btn-sharp">
              {hero.secondaryCta.label}
              <ArrowDown size={16} />
            </a>
          </motion.div>

          {/* Spec strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-12 grid grid-cols-3 max-w-md border-t border-b border-[var(--color-charred)] divide-x divide-[var(--color-charred)]"
          >
            {[
              { k: "Est.", v: "Marin County" },
              { k: "Hours", v: "Open Daily" },
              { k: "Phone", v: business.phoneDisplay },
            ].map((s) => (
              <div key={s.k} className="px-3 py-3">
                <div className="eyebrow text-charred/60">{s.k}</div>
                <div className="font-display text-sm font-semibold mt-1">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column: pulled quote pinned to the photo */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="hidden lg:flex lg:col-span-5 relative"
        >
          <div className="mt-auto mb-10 ml-auto max-w-[320px] bg-[var(--color-butcher)] border border-[var(--color-charred)] p-6">
            <div className="eyebrow text-[var(--color-oxblood)] mb-3">A Note</div>
            <p className="font-serif italic text-[18px] leading-snug text-[var(--color-charred)]">
              "A short menu, a long line, and a hot dog worth standing in it for."
            </p>
            <div className="mt-4 eyebrow text-charred/60">
              From the soapstone
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Bottom rail — page index */}
      <div className="absolute inset-x-0 bottom-0 z-30 border-t border-[var(--color-charred)] bg-[var(--color-butcher)]">
        <div className="container-editorial flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            <span className="eyebrow text-charred/70">
              The Smoked &amp; Cured Series
            </span>
            <span className="hidden md:inline-block eyebrow text-charred/40">
              1618 Redwood Hwy
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-charred/40 hidden md:inline-block">
              Scroll · See the menu
            </span>
            <ArrowDown size={14} className="text-charred/60" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { gallery } from "@/data/siteData";

export default function Gallery() {
  return (
    <section className="relative bg-[var(--color-butcher)] py-24 md:py-36 border-b border-[var(--color-charred)]">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <div className="eyebrow text-[var(--color-oxblood)] mb-4">
              § The Counter, in Pictures — Section 04
            </div>
            <h2 className="display-tight text-[clamp(2.4rem,5vw,4.2rem)] font-display font-extrabold">
              On the board
              <br />
              <span className="italic text-[var(--color-oxblood)]">today.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-6 max-w-xl font-serif italic text-[17px] text-charred/70">
            Direct-flash photography from the counter. Each plate builds on the
            griddle — the sausage snaps, the bun stays warm.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-charred">
          {gallery.map((g, i) => {
            const isLast = i === gallery.length - 1;
            const isOdd = i % 2 === 1;
            const isRightEdgeLg = (i + 1) % 4 === 0;
            return (
            <motion.figure
              key={g.src}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative aspect-[3/4] overflow-hidden border-b border-charred lg:border-r ${
                isOdd ? "md:border-r-0" : ""
              } ${isRightEdgeLg ? "lg:border-r-0" : ""} ${
                isLast ? "md:border-r-0 lg:border-r-0" : ""
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center halftone hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url(${g.src})` }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-[var(--color-butcher)] border-t border-[var(--color-charred)] p-4">
                <div className="eyebrow text-charred/60 mb-1">
                  Fig. 0{i + 1}
                </div>
                <figcaption className="font-serif italic text-[14px] text-charred/85">
                  {g.caption}
                </figcaption>
              </div>
            </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuCategories } from "@/data/siteData";

export default function Menu() {
  const [activeCat, setActiveCat] = useState(menuCategories[0].id);
  const [activeItem, setActiveItem] = useState(menuCategories[0].items[0].id);

  const category =
    menuCategories.find((c) => c.id === activeCat) ?? menuCategories[0];
  const currentItem =
    category.items.find((i) => i.id === activeItem) ?? category.items[0];

  return (
    <section
      id="menu"
      className="relative bg-[var(--color-parchment)] py-24 md:py-36 border-b border-[var(--color-charred)]"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-12 md:mb-16">
          <div className="lg:col-span-5">
            <div className="eyebrow text-[var(--color-oxblood)] mb-4">
              § The Menu — Section 01
            </div>
            <h2 className="display-tight text-[clamp(2.6rem,6vw,5rem)] font-display font-extrabold">
              The Menu.
              <br />
              <span className="italic text-[var(--color-oxblood)]">On a ticket.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-6 max-w-2xl">
            <p className="font-serif text-[18px] leading-relaxed text-charred/85">
              Short menu, by design. Hover an item to see what lands on the griddle.
              Prices are at market — step up to the counter and ask the crew what&apos;s on the board today.
            </p>
          </div>
        </div>

        {/* The deli-ticket table */}
        <div className="grid lg:grid-cols-12 border-t border-[var(--color-charred)]">
          {/* Category rail */}
          <aside className="lg:col-span-3 border-r border-[var(--color-charred)]">
            {menuCategories.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => {
                  setActiveCat(c.id);
                  setActiveItem(c.items[0].id);
                }}
                className={`w-full text-left px-6 py-6 border-b border-[var(--color-charred)] transition-colors ${
                  activeCat === c.id
                    ? "bg-[var(--color-charred)] text-[var(--color-butcher)]"
                    : "hover:bg-[var(--color-butcher)]"
                }`}
              >
                <div className="eyebrow opacity-70 mb-2">
                  § 0{idx + 1}
                </div>
                <div className="display-loose font-display font-bold text-[clamp(1.5rem,2.4vw,2rem)]">
                  {c.name}
                </div>
                <div
                  className={`font-serif italic text-[13px] mt-2 leading-snug ${
                    activeCat === c.id ? "text-butcher/80" : "text-charred/60"
                  }`}
                >
                  {c.blurb}
                </div>
              </button>
            ))}
          </aside>

          {/* Items column */}
          <div className="lg:col-span-5 border-r border-[var(--color-charred)]">
            <AnimatePresence mode="wait">
              <motion.ul
                key={category.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="divide-y divide-[var(--color-charred)]"
              >
                {category.items.map((item) => (
                  <li key={item.id} className="border-b border-[var(--color-charred)] last:border-b-0">
                    <button
                      onMouseEnter={() => setActiveItem(item.id)}
                      onFocus={() => setActiveItem(item.id)}
                      onClick={() => setActiveItem(item.id)}
                      className={`w-full text-left px-6 py-7 grid grid-cols-12 gap-4 items-start transition-colors ${
                        activeItem === item.id
                          ? "bg-[var(--color-butcher)]"
                          : "hover:bg-butcher/60"
                      }`}
                    >
                      <span className="col-span-2 font-mono text-xs tracking-widest text-charred/50 pt-2">
                        {item.id.slice(0, 3).toUpperCase()}
                      </span>
                      <span className="col-span-7">
                        <span className="display-loose font-display font-bold text-[clamp(1.6rem,2.2vw,2rem)] block">
                          {item.name}
                        </span>
                        <span className="font-serif italic text-[14px] text-charred/65 block mt-2 leading-snug">
                          {item.desc}
                        </span>
                      </span>
                      <span className="col-span-3 text-right font-mono text-[12px] tracking-widest text-charred/60 pt-2">
                        {item.price}
                      </span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {/* Image pane */}
          <div className="lg:col-span-4 relative bg-[var(--color-deep)] min-h-[320px] lg:min-h-[480px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center halftone"
                  style={{ backgroundImage: `url(${currentItem.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-[var(--color-butcher)]">
                  <div className="eyebrow text-[var(--color-stone)] mb-2">
                    On the griddle
                  </div>
                  <div className="display-loose font-display font-extrabold text-[clamp(1.6rem,2.4vw,2.4rem)]">
                    {currentItem.name}
                  </div>
                  <div className="font-serif italic text-[14px] mt-2 text-butcher/80 max-w-xs">
                    {currentItem.desc}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Top index */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
              <div className="eyebrow text-butcher/80">
                {category.name}
              </div>
              <div className="eyebrow text-butcher/80">
                {String(
                  category.items.findIndex((i) => i.id === currentItem.id) + 1
                ).padStart(2, "0")}{" "}
                / {String(category.items.length).padStart(2, "0")}
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="grid lg:grid-cols-12 mt-12 gap-6 items-start">
          <div className="lg:col-span-3 eyebrow text-charred/60">
            Dietary note
          </div>
          <div className="lg:col-span-9 font-serif text-[16px] text-charred/80 leading-relaxed">
            Vegetarian and plant-based options are available — order at the counter. All beef is sourced for natural casing snap.{" "}
            <span className="italic">Ask for today&apos;s lunch board.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

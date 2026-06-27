"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Car, Sun } from "lucide-react";
import { visit, business } from "@/data/siteData";

export default function Visit() {
  return (
    <section
      id="visit"
      className="relative bg-[var(--color-deep)] text-[var(--color-butcher)] py-24 md:py-36 border-b border-[var(--color-charred)]"
    >
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LEFT — index-style meta */}
          <div className="lg:col-span-5">
            <div className="eyebrow text-[var(--color-stone)] mb-4">
              § Section 05 — The Address
            </div>
            <h2 className="display-tight text-[clamp(2.6rem,6vw,5rem)] font-display font-extrabold">
              {visit.headline.split(" ").slice(0, -2).join(" ")}{" "}
              <span className="italic text-[var(--color-stone)]">find us.</span>
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-px bg-butcher/15 border border-butcher/15">
              {[
                { icon: MapPin, label: "Address", v: visit.addressLine },
                { icon: MapPin, label: "City", v: visit.addressCity },
                { icon: Sun, label: "Seating", v: "Outdoor, counter" },
                { icon: Car, label: "Parking", v: "The Village lot" },
              ].map((it) => {
                const Icon = it.icon;
                return (
                  <div
                    key={it.label}
                    className="bg-[var(--color-deep)] p-5 flex flex-col gap-3"
                  >
                    <Icon size={16} className="text-[var(--color-stone)]" />
                    <div>
                      <div className="eyebrow text-butcher/50">
                        {it.label}
                      </div>
                      <div className="font-display font-semibold text-[15px] mt-1">
                        {it.v}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-sharp btn-oxblood"
              >
                <MapPin size={16} /> Get Directions
              </a>
              <a
                href={business.phoneLink}
                className="btn-sharp !border-[var(--color-butcher)] !text-[var(--color-butcher)] hover:!bg-[var(--color-butcher)] hover:!text-[var(--color-charred)]"
              >
                <Phone size={16} /> Call {business.phoneDisplay}
              </a>
            </div>
          </div>

          {/* RIGHT — map embed + hours table */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Map block */}
            <div className="relative aspect-[16/10] border border-butcher/40 overflow-hidden">
              <iframe
                title="Stang's — Location Map"
                src={business.embedMapUrl}
                className="absolute inset-0 w-full h-full grayscale-[20%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-3 left-3 px-3 py-1 bg-butcher/95 border border-[var(--color-charred)] eyebrow">
                Live Map · Corte Madera, CA
              </div>
            </div>

            {/* Hours block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-butcher/15 border border-butcher/15">
              {visit.hours.map((h) => (
                <div key={h.day} className="bg-[var(--color-deep)] p-5">
                  <div className="eyebrow text-[var(--color-stone)]">{h.day}</div>
                  <div className="font-display font-bold text-[18px] mt-1">
                    {h.time}
                  </div>
                </div>
              ))}
            </div>

            <p className="font-serif italic text-[14px] text-butcher/60">
              {business.hoursDetail}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

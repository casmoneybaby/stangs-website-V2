"use client";

import { MapPin, Phone, Instagram } from "lucide-react";
import { business } from "@/data/siteData";

const footerSections = [
  {
    label: "Visit",
    links: [
      { label: "The Menu", href: "#menu" },
      { label: "Build Your Dog", href: "#build" },
      { label: "The Counter", href: "#counter" },
      { label: "Press", href: "#press" },
    ],
  },
  {
    label: "Hours",
    links: [
      { label: "Mon – Thu · Lunch + Early Dinner", href: "#visit" },
      { label: "Fri – Sat · Open Late", href: "#visit" },
      { label: "Sunday · Lunch Service", href: "#visit" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-charred)] text-[var(--color-butcher)] border-t border-[var(--color-charred)]">
      <div className="container-editorial pt-16 md:pt-24 pb-10">
        {/* Massive masthead */}
        <div className="display-tight text-[clamp(3rem,12vw,11rem)] font-display font-extrabold leading-[0.85]">
          STANG&apos;S
        </div>
        <div className="mt-4 grid grid-cols-12 eyebrow text-butcher/50">
          <span className="col-span-6 md:col-span-3">
            Hot Dogs &amp; Sausages
          </span>
          <span className="col-span-6 md:col-span-3">
            {business.locationLine}
          </span>
          <span className="hidden md:inline-block md:col-span-3">
            Corte Madera, CA
          </span>
          <span className="hidden md:inline-block md:col-span-3 text-right">
            Est. Marin County
          </span>
        </div>

        <div className="rule my-12 bg-butcher/40" />

        {/* Footer columns */}
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="font-serif text-[19px] leading-relaxed max-w-md text-butcher/90">
              A neighborhood hot-dog counter inside The Village at Corte Madera.
              Come hungry, order fast, eat in the sun.
            </p>
            <div className="mt-8 flex flex-col gap-3 font-mono text-[14px]">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[var(--color-stone)]"
              >
                <MapPin size={14} /> {business.address.full}
              </a>
              <a
                href={business.phoneLink}
                className="flex items-center gap-3 hover:text-[var(--color-stone)]"
              >
                <Phone size={14} /> {business.phoneDisplay}
              </a>
              <a
                href={`https://instagram.com/${business.instagramHandle.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[var(--color-stone)]"
              >
                <Instagram size={14} /> {business.instagramHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-10">
            {footerSections.map((s) => (
              <div key={s.label}>
                <div className="eyebrow text-[var(--color-stone)] mb-4">
                  {s.label}
                </div>
                <ul className="space-y-2 font-serif">
                  {s.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="hover:text-[var(--color-stone)] transition-colors"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="rule my-10 bg-butcher/40" />

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-butcher/50">
          <span>© {new Date().getFullYear()} Stang&apos;s · All Rights Reserved</span>
          <span>The Smoked &amp; Cured Series — Vol. 01</span>
          <span>Corte Madera, California</span>
        </div>
      </div>
    </footer>
  );
}

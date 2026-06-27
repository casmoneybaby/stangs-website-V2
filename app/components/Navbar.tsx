"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { navLinks, business } from "@/data/siteData";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-butcher/95 backdrop-blur-sm border-b border-[var(--color-charred)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container-editorial flex items-center justify-between h-16 md:h-20">
        {/* Wordmark */}
        <a href="#top" className="group flex items-end gap-2">
          <span className="display-tight text-2xl md:text-3xl text-[var(--color-oxblood)] font-display font-extrabold">
            Stang&apos;s
          </span>
          <span className="eyebrow hidden md:inline-block pb-1 text-charred/60">
            Vol. 01
          </span>
        </a>

        {/* Center links — desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 eyebrow text-charred/80 hover:text-[var(--color-oxblood)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right rail — sharp buttons */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={business.phoneLink}
            className="btn-sharp btn-solid !py-2 !px-3 !text-[12px]"
          >
            <Phone size={14} /> Call
          </a>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-sharp btn-oxblood !py-2 !px-3 !text-[12px]"
          >
            <MapPin size={14} /> Visit
          </a>
        </div>

        {/* Mobile: only Visit */}
        <a
          href={business.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="md:hidden btn-sharp btn-oxblood !py-2 !px-3 !text-[11px]"
        >
          Visit
        </a>
      </div>
    </header>
  );
}

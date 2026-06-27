"use client";

import { useEffect, useState } from "react";
import { Phone, MapPin } from "lucide-react";
import { business } from "@/data/siteData";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="grid grid-cols-2 border-t border-charred bg-charred text-butcher">
        <a
          href={business.phoneLink}
          tabIndex={visible ? 0 : -1}
          className="py-4 flex items-center justify-center gap-2 border-r border-butcher/20 eyebrow"
        >
          <Phone size={14} /> Call
        </a>
        <a
          href={business.mapsUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={visible ? 0 : -1}
          className="py-4 flex items-center justify-center gap-2 eyebrow bg-oxblood"
        >
          <MapPin size={14} /> Visit
        </a>
      </div>
    </div>
  );
}

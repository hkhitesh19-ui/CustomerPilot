"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { ArrowUpIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3">
        <a
          href={`https://wa.me/${site.whatsapp}`}
          aria-label="Chat on WhatsApp"
          className="grid h-11 w-11 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] transition-transform hover:scale-105"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
        <a
          href={`tel:${site.phoneHref}`}
          aria-label="Call us"
          className="grid h-11 w-11 place-items-center rounded-full bg-[#1faa4b] text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] transition-transform hover:scale-105"
        >
          <PhoneIcon className="h-5 w-5" />
        </a>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-4 z-40 grid h-10 w-10 place-items-center rounded-[3px] bg-[#4a4a4a] text-white shadow-lg transition-opacity ${
          showTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUpIcon className="h-4 w-4" />
      </button>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";
import {
  ArrowRightIcon,
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "./Icons";
import { nav, site } from "@/lib/content";

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
} as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href="/packages"
        className="block bg-gradient-to-r from-[#0b6bf2] via-[#12b6e9] to-[#22e0d5] py-1.5 text-white transition-opacity hover:opacity-95"
      >
        <span className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-3 text-[10.5px] font-semibold tracking-wide sm:text-[11.5px]">
          <SparkleIcon className="h-3.5 w-3.5" />
          <span>Christmas Special: up to 50% OFF</span>
          <span className="hidden text-white/75 sm:inline">on website packages</span>
          <span className="text-white/75">· 15–31 Dec 2026</span>
        </span>
      </a>

      <div className="bg-[#0b1b3f] text-white/80">
        <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between gap-4 px-4 text-[12px]">
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phoneHref}`} className="flex items-center gap-1.5 transition-colors hover:text-white">
              <PhoneIcon className="h-3.5 w-3.5" />
              {site.phonePrimary}
            </a>
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 transition-colors hover:text-white sm:flex">
              <MailIcon className="h-3.5 w-3.5" />
              {site.email}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-white/45 md:inline">Mon – Sat · 10 AM to 6 PM</span>
            <span className="flex items-center gap-3">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="text-white/55 transition-colors hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50">
        <div
          className={`border-b transition-all duration-300 ${
            scrolled
              ? "border-[#0b1b3f]/10 bg-white/85 shadow-[0_18px_40px_-32px_rgba(11,27,63,0.75)] backdrop-blur-xl"
              : "border-transparent bg-white"
          }`}
        >
          <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-6 px-4">
            <a href="/" aria-label={`${site.name} home`}>
              <BrandMark />
            </a>

            <nav className="hidden items-center gap-1 rounded-full border border-[#e9edf5] bg-[#f6f8fc] p-1.5 lg:flex">
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-full px-4 py-2 font-display text-[12.5px] font-semibold text-[#3c4b6b] transition-all hover:bg-white hover:text-[#0b6bf2] hover:shadow-[0_6px_16px_-12px_rgba(11,27,63,0.9)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat on WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#e9edf5] text-[#0b1b3f] transition-colors hover:border-[#25d366] hover:text-[#25d366]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href="/#enquiry"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b6bf2] to-[#18c2e0] px-5 py-3 font-display text-[12.5px] font-bold text-white shadow-[0_16px_30px_-18px_rgba(11,107,242,0.95)] transition-transform hover:-translate-y-0.5"
              >
                Get a Quote
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#e9edf5] text-[#0b1b3f] transition-colors hover:bg-[#f6f8fc] lg:hidden"
            >
              {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden border-b border-[#e9edf5] bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
            open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="mx-auto flex max-w-[1200px] flex-col px-4 py-3">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-[#f1f4f9] py-3.5 font-display text-[14px] font-semibold text-[#0b1b3f] last:border-0"
              >
                {item.label}
                <ArrowRightIcon className="h-3.5 w-3.5 text-[#9aa6bd]" />
              </a>
            ))}

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href="/#enquiry"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0b6bf2] to-[#18c2e0] px-5 py-3 font-display text-[13px] font-bold text-white"
              >
                Get a Quote
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25d366]/40 px-5 py-3 font-display text-[13px] font-bold text-[#128c4b]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#f1f4f9] pt-3 text-[12px] text-[#5a6784]">
              <a href={`tel:${site.phoneHref}`} className="flex items-center gap-1.5">
                <PhoneIcon className="h-3.5 w-3.5" />
                {site.phonePrimary}
              </a>
              <span className="flex items-center gap-3 text-[#0b1b3f]">
                {site.socials.map((social) => {
                  const Icon = socialIcons[social.label as keyof typeof socialIcons];
                  return (
                    <a key={social.label} href={social.href} aria-label={social.label}>
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </span>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

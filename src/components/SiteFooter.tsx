import { footer, site } from "@/lib/content";
import { BrandMark } from "./BrandMark";
import {
  ArrowRightIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
} as const;

export function SiteFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#070f24] text-white/70">
      <span id="terms" className="block h-0" aria-hidden="true" />

      <div className="pointer-events-none absolute -left-24 -top-32 h-72 w-72 rounded-full bg-[#0b6bf2]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#22e0d5]/12 blur-[120px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#22e0d5]/60 to-transparent" />

      <div className="relative mx-auto max-w-[1200px] px-4">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <BrandMark variant="footer" onDark />
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed text-white/55">{footer.aboutBody}</p>

            <div className="mt-6 flex items-center gap-2.5">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all hover:-translate-y-0.5 hover:border-[#22e0d5]/60 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] text-white/55 transition-colors hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#22e0d5] transition-all group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white">
              Get in touch
            </h3>

            <a
              href={`tel:${site.phoneHref}`}
              className="mt-5 flex items-start gap-3 text-white transition-opacity hover:opacity-80"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/8 text-[#22e0d5]">
                <PhoneIcon className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-[15px] font-semibold leading-tight">{site.phonePrimary}</span>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="mt-3 flex items-center gap-3 text-[13.5px] text-white/60 transition-colors hover:text-white"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/8 text-[#22e0d5]">
                <MailIcon className="h-3.5 w-3.5" />
              </span>
              {site.email}
            </a>

            <p className="mt-3 text-[13px] text-white/45">{footer.hours.lines[0]}</p>

            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#22e0d5]/40 bg-[#22e0d5]/10 px-4 py-2.5 font-display text-[12.5px] font-bold text-[#9cf3ec] transition-colors hover:bg-[#22e0d5]/20"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowRightIcon className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-[12px] text-white/40 sm:flex-row">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-5">
            <a href="/packages#terms" className="transition-colors hover:text-white/70">
              Privacy
            </a>
            <a href="/packages#terms" className="transition-colors hover:text-white/70">
              Terms
            </a>
            <a href="/#contact" className="transition-colors hover:text-white/70">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

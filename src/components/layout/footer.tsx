"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOOTER } from "@/data/home";
import {
  FacebookIcon,
  LinkedinIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  tiktok: TiktokIcon,
  youtube: YoutubeIcon,
};

export const Footer = () => {
  const { language } = useLanguage();
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 50);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <footer className="surface-blend border-t-[3px] border-gold bg-green text-white">
        <div className="site-container">
          <div className="grid gap-8 py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,2fr)] lg:gap-10 lg:py-12">
            {/* Identity + contact */}
            <Reveal>
              <Link href="/" className="group inline-flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm">
                  <Image
                    src={FOOTER.logo}
                    alt={t(language, "University of Swat Logo")}
                    width={36}
                    height={36}
                    className="h-8 w-auto"
                  />
                </span>
                <span>
                  <span className="block font-heading text-base font-semibold leading-tight tracking-[0.01em]">
                    {t(language, "University of Swat")}
                  </span>
                  <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.18em] text-white/55">
                    {t(language, FOOTER.established)}
                  </span>
                </span>
              </Link>

              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/70">
                {t(language, FOOTER.tagline)}
              </p>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/55">
                {t(language, FOOTER.about)}
              </p>

              <ul className="mt-4 space-y-2 text-xs">
                <li className="flex gap-2">
                  <MapPin aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-white/45" />
                  <span className="text-white/70">{t(language, FOOTER.contact.address)}</span>
                </li>
                <li className="flex gap-2">
                  <Phone aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-white/45" />
                  <a
                    href={FOOTER.contact.phoneHref}
                    className="link-underline text-white/70 transition-colors hover:text-white"
                  >
                    {FOOTER.contact.phone}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Mail aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-white/45" />
                  <a
                    href={FOOTER.contact.emailHref}
                    className="link-underline break-all text-white/70 transition-colors hover:text-white"
                  >
                    {FOOTER.contact.email}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Clock aria-hidden="true" size={13} className="mt-0.5 shrink-0 text-white/45" />
                  <span className="text-white/70">{t(language, FOOTER.contact.hours)}</span>
                </li>
              </ul>
            </Reveal>

            {/* Sitemap */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
              {FOOTER.columns.map((column, index) => (
                <Reveal key={column.heading} delay={index * 0.06}>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                    {t(language, column.heading)}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-xs leading-snug text-white/70 transition-colors hover:text-white"
                        >
                          {t(language, link.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}

              <Reveal delay={0.18}>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  {t(language, "Connect")}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FOOTER.social.map((social) => {
                    const Icon = SOCIAL_ICONS[social.icon] ?? FacebookIcon;
                    return (
                      <Link
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors duration-300 hover:border-white/60 hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </Link>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3 border-t border-white/10 py-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[11px] text-white/40">{t(language, FOOTER.charter)}</p>
              <p className="mt-1 text-[11px] text-white/50">{t(language, FOOTER.copyright)}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <nav aria-label={t(language, "Legal")} className="flex flex-wrap gap-x-4 gap-y-1">
                {FOOTER.legal.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="link-underline text-[11px] text-white/55 transition-colors hover:text-white"
                  >
                    {t(language, item.label)}
                  </Link>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group inline-flex items-center gap-1.5 self-start rounded-lg border border-white/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-white/65 transition-colors hover:border-white/50 hover:text-white sm:self-auto"
              >
                {t(language, "Back to top")}
                <ArrowUp
                  aria-hidden="true"
                  size={12}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t(language, "Top of Site")}
        title={t(language, "Top of Site")}
        className={cn(
          "fixed bottom-6 left-5 z-[100] flex h-11 w-11 items-center justify-center rounded-full bg-green text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
          showTop
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-3 opacity-0"
        )}
      >
        <ArrowUp aria-hidden="true" size={18} strokeWidth={2} />
      </button>
    </>
  );
};

export default Footer;

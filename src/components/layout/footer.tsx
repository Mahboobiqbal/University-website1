"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUp, BadgeCheck, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOOTER, FOOTER_BADGE } from "@/data/home";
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

const BADGE_ICONS = [BadgeCheck, ShieldCheck];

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
      <footer className="bg-green text-white">
        {/* Thin accent rule marks the start of the footer without covering any content */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-brand via-gold to-brand"
        />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,2fr)] lg:gap-20">
            {/* Identity + contact */}
            <Reveal>
              <Link href="/" className="group inline-flex items-center gap-3.5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/[0.07] p-1.5">
                  <Image
                    src={FOOTER.logo}
                    alt={t(language, "University of Swat Logo")}
                    width={46}
                    height={46}
                    className="h-11 w-auto"
                  />
                </span>
                <span>
                  <span className="block font-heading text-xl font-semibold leading-tight tracking-[0.01em]">
                    {t(language, "University of Swat")}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
                    {t(language, FOOTER.established)}
                  </span>
                </span>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
                {t(language, FOOTER.tagline)}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
                {t(language, FOOTER.about)}
              </p>

              <ul className="mt-7 space-y-3.5 text-sm">
                <li className="flex gap-3">
                  <MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-white/45" />
                  <span className="text-white/70">{t(language, FOOTER.contact.address)}</span>
                </li>
                <li className="flex gap-3">
                  <Phone aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-white/45" />
                  <a
                    href={FOOTER.contact.phoneHref}
                    className="link-underline text-white/70 transition-colors hover:text-white"
                  >
                    {FOOTER.contact.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-white/45" />
                  <a
                    href={FOOTER.contact.emailHref}
                    className="link-underline break-all text-white/70 transition-colors hover:text-white"
                  >
                    {FOOTER.contact.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-white/45" />
                  <span className="text-white/70">{t(language, FOOTER.contact.hours)}</span>
                </li>
              </ul>

              <Link
                href="/apply"
                className="group mt-7 inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                {t(language, "Apply for admission")}
                <ArrowRight
                  aria-hidden="true"
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <div className="mt-7 flex items-center gap-2.5">
                {FOOTER.social.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon] ?? FacebookIcon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/75 transition-colors duration-300 hover:border-white/60 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            {/* Sitemap */}
            <div className="grid gap-10 sm:grid-cols-3">
              {FOOTER.columns.map((column, index) => (
                <Reveal key={column.heading} delay={index * 0.06}>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    {t(language, column.heading)}
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noopener noreferrer" : undefined}
                          className="text-sm leading-snug text-white/70 transition-colors hover:text-white"
                        >
                          {t(language, link.label)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-5 border-t border-white/10 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h2 className="text-sm font-semibold text-white">
                {t(language, FOOTER.newsletterTitle)}
              </h2>
              <p className="mt-1.5 text-xs text-white/55">
                {t(language, FOOTER.newsletterNote)}
              </p>
            </div>
            <form
              className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="footer-newsletter-email">
                {t(language, "Your Email Address")}
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                placeholder={t(language, "Your Email Address")}
                className="h-11 flex-1 rounded-lg border border-white/25 bg-white/[0.06] px-4 text-sm text-white placeholder-white/40 transition-colors focus:border-white/60 focus:outline-none"
              />
              <button
                type="submit"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-green transition-colors hover:bg-white/85"
              >
                {t(language, "Subscribe")}
                <ArrowRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>

          {/* Accreditation */}
          <div className="flex flex-col gap-4 border-t border-white/10 py-6 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
              {FOOTER_BADGE.items.map((badge, index) => {
                const Icon = BADGE_ICONS[index] ?? BadgeCheck;
                return (
                  <li key={badge.value} className="flex items-center gap-3">
                    <Icon aria-hidden="true" size={20} className="shrink-0 text-white/45" />
                    <span className="leading-tight">
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-white/40">
                        {t(language, badge.label)}
                      </span>
                      <span className="block text-sm font-medium text-white/85">
                        {badge.value} — {t(language, badge.caption)}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-white/45">{t(language, FOOTER.charter)}</p>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4 border-t border-white/10 py-6 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-white/50">{t(language, FOOTER.copyright)}</p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <nav aria-label={t(language, "Legal")} className="flex flex-wrap gap-x-6 gap-y-2">
                {FOOTER.legal.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="link-underline text-xs text-white/55 transition-colors hover:text-white"
                  >
                    {t(language, item.label)}
                  </Link>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group inline-flex items-center gap-2 self-start rounded-lg border border-white/20 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-white/65 transition-colors hover:border-white/50 hover:text-white sm:self-auto"
              >
                {t(language, "Back to top")}
                <ArrowUp
                  aria-hidden="true"
                  size={13}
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

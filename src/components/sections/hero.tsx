"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccentTitle } from "@/components/ui/section-heading";
import { HERO } from "@/data/home";
import { IMAGES } from "@/data/images";
import {
  FacebookIcon,
  LinkedinIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";
import {
  DEFAULT_THEME,
  readStoredTheme,
  subscribeToTheme,
  type ThemeId,
} from "@/lib/theme";

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  tiktok: TiktokIcon,
  youtube: YoutubeIcon,
};

/**
 * Full-bleed video hero modelled on the HBKU homepage: one viewport-height
 * media band, headline anchored bottom-left, a quiet "Learn More" link, a
 * scroll cue and the university's social profiles on the edge of the frame.
 *
 * The video is decorative: it is muted, looped, pausable, skipped entirely
 * for reduced-motion visitors, and backed by a still image only when the
 * video cannot play. The pause/play button is driven by the element's own
 * `play`/`playing`/`pause` events, so it also tells the truth when the
 * browser blocks autoplay.
 */
export const Hero = () => {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const theme = React.useSyncExternalStore<ThemeId>(
    subscribeToTheme,
    readStoredTheme,
    () => DEFAULT_THEME
  );
  const isSpecialDay = theme === "pakistan-day";
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [videoUnavailable, setVideoUnavailable] = React.useState(false);
  // Remember whether the visitor paused on purpose, so returning to the tab
  // does not override their choice.
  const userPausedRef = React.useRef(false);

  // Keep the control in sync with the real element, including autoplay that
  // the browser refuses (low-power mode, data saver, strict policies).
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    const syncState = () => setIsPlaying(!video.paused && !video.ended);

    video.addEventListener("play", syncState);
    video.addEventListener("playing", syncState);
    video.addEventListener("pause", syncState);
    video.addEventListener("ended", syncState);

    // Force the muted property before asking to play: some browsers ignore a
    // server-rendered `muted` attribute for programmatic playback.
    video.muted = true;
    video.defaultMuted = true;

    const start = () => {
      const playback = video.play();
      if (playback) playback.catch(() => setIsPlaying(false));
    };

    // Browsers defer autoplay in hidden tabs; resume once the page is visible.
    const resumeWhenVisible = () => {
      if (document.visibilityState === "visible" && video.paused && !userPausedRef.current) {
        start();
      }
    };

    start();
    syncState();
    document.addEventListener("visibilitychange", resumeWhenVisible);
    resumeWhenVisible();

    return () => {
      video.removeEventListener("play", syncState);
      video.removeEventListener("playing", syncState);
      video.removeEventListener("pause", syncState);
      video.removeEventListener("ended", syncState);
      document.removeEventListener("visibilitychange", resumeWhenVisible);
    };
  }, [prefersReducedMotion]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      const playback = video.play();
      if (playback) playback.catch(() => setIsPlaying(false));
      return;
    }
    userPausedRef.current = true;
    video.pause();
  };

  const showVideoControl = !prefersReducedMotion && !videoUnavailable;

  return (
    <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-green">
      <div className="absolute inset-0 z-0 bg-green">
        {prefersReducedMotion || videoUnavailable ? (
          <Image
            src="/class-picture.jpg"
            alt={t(language, "University of Swat students in a lecture")}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <video
            ref={(node) => {
              videoRef.current = node;
              // Attribute is rendered too, but set the property immediately so
              // autoplay can never be attempted with sound.
              if (node) node.muted = true;
            }}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setVideoUnavailable(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src={IMAGES.hero.video} type="video/mp4" />
          </video>
        )}
        {/* Left scrim keeps the headline readable over bright frames */}
        <div className="absolute inset-0 bg-gradient-to-r from-green/60 via-green/28 to-green/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-green/55 via-green/0 to-green/10" />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand/20 via-transparent to-transparent" />
        <div aria-hidden="true" className="hero-pattern pointer-events-none absolute inset-0" />
      </div>

      {/* Social rail — desktop, vertically centred clear of the chatbot and
          the floating colour-switcher tab at the right edge */}
      <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center xl:flex">
        <ul className="flex flex-col items-center gap-3">
          {HERO.social.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon] || FacebookIcon;
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="glass-icon-dark flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:border-white hover:bg-white hover:text-green"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="site-container relative z-10 pb-8 pt-[132px] lg:pb-12 xl:pt-[196px]">
        <div className="max-w-[860px]">
          {isSpecialDay && (
            <div className="mb-6">
              <svg viewBox="0 0 60 30" className="h-8 w-12" aria-hidden="true">
                <rect width="60" height="10" fill="#009246" />
                <rect y="10" width="60" height="10" fill="#ffffff" />
                <rect y="20" width="60" height="10" fill="#ce1126" />
                <path d="M15 1.8 A3.4 3.4 0 1 0 15 8.2 A2.6 2.6 0 1 1 15 1.8 Z" fill="#ffffff" />
                <polygon points="45,22.8 47.1,24.32 46.29,26.78 43.71,26.78 42.9,24.32 45.53,24.27 45.86,25.28 45,25.9 44.14,25.28 44.47,24.27" fill="#ffffff" />
              </svg>
            </div>
          )}
          <div className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-gold sm:w-14" />
            <span className="text-eyebrow font-semibold uppercase text-white/90">
              {t(language, "University of Swat · Est. 2010")}
            </span>
          </div>

          <h1 className="text-display text-balance font-heading font-extrabold tracking-[-0.035em] text-white">
            <AccentTitle
              text={t(language, HERO.headline)}
              accentClassName="text-gold"
            />
          </h1>

          <p className="mt-5 max-w-[620px] text-lg font-normal leading-relaxed text-white/90">
            {t(language, HERO.subtext)}
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button href="/apply" variant="accent" size="lg" className="justify-center">
              {t(language, "Apply Now")}
              <ArrowRight aria-hidden="true" size={17} />
            </Button>
            <Link
              href="/programs"
              className="btn-anim glass-button-light inline-flex h-12 items-center justify-center rounded-[var(--radius-control)] px-7 text-base font-semibold text-white transition-colors hover:bg-white hover:text-green"
            >
              {t(language, "Explore Programs")}
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-1 py-3 text-sm font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline sm:ml-2"
            >
              {t(language, HERO.learnMore)}
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>

          {/* Social links — mobile / tablet, where the edge rail is hidden */}
          <div className="mt-8 flex items-center gap-3 xl:hidden">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
              {t(language, "Follow us")}
            </span>
            <ul className="flex items-center gap-2">
              {HERO.social.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon] || FacebookIcon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="glass-icon-dark flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:border-white hover:bg-white hover:text-green"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/20 pt-5 sm:mt-14">
          <Link
            href="#about"
            className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/80 transition-colors hover:text-white"
          >
            {t(language, HERO.scroll)}
            <ChevronDown
              aria-hidden="true"
              size={15}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </Link>

          {showVideoControl && (
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={
                isPlaying
                  ? t(language, "Pause background video")
                  : t(language, "Play background video")
              }
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
            >
              {isPlaying ? (
                <Pause aria-hidden="true" size={13} />
              ) : (
                <Play aria-hidden="true" size={13} />
              )}
              {isPlaying ? t(language, "Pause video") : t(language, "Play video")}
            </button>
          )}

          <span className="ml-auto hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:block">
            {t(language, "Charbagh · Swat · Pakistan")}
          </span>
        </div>
      </div>
    </section>
  );
};

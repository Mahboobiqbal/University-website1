"use client";

import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQS } from "@/data/faqs";
import { useLanguage } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export function FaqSection() {
  const { language } = useLanguage();

  return (
    <section id="faq" className="section-pad relative isolate overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="home-glow home-glow-brand -right-32 top-10 h-80 w-80"
      />
      <div className="site-container relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="self-start lg:sticky lg:top-32">
            <SectionHeading
              eyebrow={t(language, "Admissions help")}
              title={t(language, FAQS.heading)}
              description={t(language, FAQS.subtext)}
              underline
            />
            <Button href={FAQS.contact.href} variant="secondary" size="lg" className="mt-7">
              <MessageCircleQuestion aria-hidden="true" size={18} />
              {t(language, FAQS.contact.label)}
            </Button>
          </div>

          <div className="space-y-3">
            {FAQS.items.map((item) => (
              <details key={item.question} className="surface-card group overflow-hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                      {t(language, item.category)}
                    </span>
                    <span className="mt-1.5 block text-base font-semibold leading-snug text-charcoal">
                      {t(language, item.question)}
                    </span>
                  </span>
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-charcoal transition-transform duration-300 group-open:rotate-180">
                    <ChevronDown aria-hidden="true" size={16} />
                  </span>
                </summary>
                <div className="border-t border-line/80 px-5 pb-5 pt-4 text-sm leading-relaxed text-ink-soft">
                  {t(language, item.answer)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

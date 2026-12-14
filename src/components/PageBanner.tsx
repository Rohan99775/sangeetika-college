"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { BilingualText } from "@/data/content";
import { ClassicalDivider, MandalaMotif } from "@/components/ClassicalMotifs";

interface PageBannerProps {
  eyebrow: BilingualText;
  title: BilingualText;
  description: BilingualText;
  breadcrumb: BilingualText;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageBannerProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-[#E6DAC4] bg-classical-paper py-12 sm:py-16">
      <div className="pointer-events-none absolute -right-24 -top-24 opacity-[0.12] select-none">
        <MandalaMotif className="h-80 w-80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#564D44]"
        >
          <Link href="/" className="transition-colors hover:text-[#7A1C1C]">
            {lang === "hi" ? "मुखपृष्ठ" : "Home"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C59B27]" />
          <span className="font-semibold text-[#7A1C1C]">{t(breadcrumb)}</span>
        </nav>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
          {t(eyebrow)}
        </p>
        <h1 className="font-display mx-auto mt-3 max-w-4xl text-3xl font-bold leading-tight text-[#1E1B18] sm:text-4xl lg:text-[2.75rem]">
          {t(title)}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#564D44] sm:text-base">
          {t(description)}
        </p>
        <ClassicalDivider showSwaras className="mt-6" />
      </div>
    </section>
  );
}

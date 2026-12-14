"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_LABELS, type BilingualText } from "@/data/content";
import { PageBanner } from "@/components/PageBanner";

interface LegalSection {
  heading: BilingualText;
  body: BilingualText;
}

interface LegalDocumentViewProps {
  breadcrumb: BilingualText;
  eyebrow: BilingualText;
  title: BilingualText;
  description: BilingualText;
  updatedAt: BilingualText;
  sections: LegalSection[];
}

export function LegalDocumentView({
  breadcrumb,
  eyebrow,
  title,
  description,
  updatedAt,
  sections,
}: LegalDocumentViewProps) {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner
        breadcrumb={breadcrumb}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <section className="bg-[#FDFBF7] py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="royal-card rounded-3xl p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#967111]">
              {t(updatedAt)}
            </p>

            <div className="mt-6 space-y-7">
              {sections.map((section) => (
                <article
                  key={section.heading.en}
                  className="border-b border-[#E6DAC4] pb-6 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-display text-xl font-bold text-[#7A1C1C]">
                    {t(section.heading)}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#564D44] sm:text-base">
                    {t(section.body)}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E6DAC4] pt-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A1C1C] hover:text-[#5C1313]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t(UI_LABELS.backToHome)}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

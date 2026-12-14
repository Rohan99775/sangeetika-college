"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ADMISSION_FAQS } from "@/data/content";
import { AdmissionSection } from "@/components/AdmissionSection";
import { MotionReveal } from "@/components/MotionReveal";

function mapDisciplineParam(param: string | null): string {
  if (!param) return "vocal";
  if (param === "instrumental") return "harmonium";
  return param;
}

export function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const disciplineParam = mapDisciplineParam(searchParams.get("discipline"));
  return (
    <AdmissionSection
      key={disciplineParam}
      defaultDiscipline={disciplineParam}
      sectionId="admission-inquiry"
    />
  );
}

export function AdmissionFaqSection() {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-sandstone-subtle py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
            {lang === "hi" ? "सामान्य प्रश्न" : "Frequently Asked Questions"}
          </p>
          <h2 className="font-display mt-3 text-2xl font-bold text-[#1E1B18] sm:text-3xl">
            {lang === "hi"
              ? "प्रवेश एवं पाठ्यक्रम से जुड़े प्रमुख प्रश्न"
              : "Common Questions About Admissions & Courses"}
          </h2>
        </MotionReveal>

        <div className="mt-8 space-y-3">
          {ADMISSION_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q.en}
                className="royal-card overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-[#1E1B18]">
                    {t(faq.q)}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#7A1C1C] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E6DAC4] px-6 py-4 text-sm leading-relaxed text-[#564D44]">
                    {t(faq.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

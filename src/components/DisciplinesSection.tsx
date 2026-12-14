"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Disc3,
  GraduationCap,
  HeartHandshake,
  Mic2,
  Music,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ACADEMIC_PATHWAYS,
  DISCIPLINES,
  SOCIAL_MISSION,
  UI_LABELS,
  type DisciplineItem,
} from "@/data/content";
import { ClassicalDivider } from "@/components/ClassicalMotifs";
import { MotionReveal } from "@/components/MotionReveal";

type FilterKey = "all" | DisciplineItem["id"];

const DISCIPLINE_ICONS: Record<DisciplineItem["id"], React.ElementType> = {
  vocal: Mic2,
  tabla: Disc3,
  kathak: Sparkles,
  instrumental: Music,
};

interface DisciplinesSectionProps {
  mode?: "preview" | "full";
}

export function DisciplinesSection({ mode = "preview" }: DisciplinesSectionProps) {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<FilterKey>("all");

  const visibleDisciplines =
    selected === "all"
      ? DISCIPLINES
      : DISCIPLINES.filter((item) => item.id === selected);

  const filterOptions: { key: FilterKey; label: { hi: string; en: string } }[] = [
    { key: "all", label: { hi: "सभी संकाय", en: "All Disciplines" } },
    ...DISCIPLINES.map((d) => ({ key: d.id, label: d.title })),
  ];

  return (
    <section
      id="courses"
      className="bg-sandstone-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
            {lang === "hi"
              ? "प्रमुख संगीत विधाएँ एवं शैक्षणिक पाठ्यक्रम"
              : "Core Disciplines & Academic Pathways"}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#1E1B18] sm:text-4xl">
            {lang === "hi"
              ? "शास्त्रीय संगीत, नृत्य एवं वाद्य प्रशिक्षण के प्रमाणित संकाय"
              : "Certified Training in Classical Vocal, Tabla, Kathak & Instruments"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#564D44] sm:text-base">
            {lang === "hi"
              ? "प्रारंभिक रुचि बैच से लेकर RMTU ग्वालियर से संबद्ध डिप्लोमा, स्नातक (BPA) और स्नातकोत्तर (M.A. संगीत) तक समग्र गुरुकुल एवं विश्वविद्यालयीन शिक्षण।"
              : "From foundational hobby batches to RMTU Gwalior affiliated Diploma, BPA, and M.A. Music degrees — blending traditional riyaz with structured academic mastery."}
          </p>
          <ClassicalDivider className="mt-6" />
        </MotionReveal>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label={lang === "hi" ? "संगीत संकाय चुनें" : "Filter music disciplines"}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {filterOptions.map((option) => {
            const active = selected === option.key;
            return (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(option.key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                  active
                    ? "bg-[#7A1C1C] text-[#FDFBF7] shadow-md"
                    : "border border-[#D8C59E] bg-[#FFFDF9] text-[#564D44] hover:border-[#C59B27] hover:text-[#7A1C1C]"
                }`}
              >
                {t(option.label)}
              </button>
            );
          })}
        </div>

        {/* Discipline Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className={`mt-9 grid gap-6 ${
              visibleDisciplines.length === 1
                ? "mx-auto max-w-3xl grid-cols-1"
                : "md:grid-cols-2"
            }`}
          >
            {visibleDisciplines.map((item) => {
              const Icon = DISCIPLINE_ICONS[item.id];
              return (
                <article
                  key={item.id}
                  className="royal-card royal-card-hover flex flex-col justify-between rounded-3xl p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7A1C1C] text-[#E5C158] shadow-xs">
                          <Icon className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#967111]">
                            {t(item.badge)}
                          </span>
                          <h3 className="font-display text-xl font-bold text-[#1E1B18] sm:text-2xl">
                            {t(item.title)}
                          </h3>
                        </div>
                      </div>
                      <span className="rounded-full border border-[#C59B27]/45 bg-[#F6ECD2]/70 px-3 py-1 text-[11px] font-semibold text-[#7A1C1C]">
                        {t(item.levels)}
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-semibold text-[#7A1C1C] sm:text-sm">
                      {t(item.subtitle)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#564D44]">
                      {t(item.description)}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {t(item.highlights).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1E1B18]/90 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-[#E6DAC4] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-[#564D44]">
                      {t(item.outcome)}
                    </p>
                    <Link
                      href={`/contact?discipline=${item.id}#admission-form`}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#7A1C1C] transition-colors hover:text-[#5C1313] sm:text-sm"
                    >
                      <span>{t(UI_LABELS.inquireForCourse)}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Academic Pathways Strip */}
        <MotionReveal className="mt-16">
          <div className="rounded-3xl border border-[#DFD1B5] bg-[#FFFDF9] p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#967111]">
                  <GraduationCap className="h-4 w-4 text-[#7A1C1C]" />
                  <span>
                    {lang === "hi"
                      ? "शैक्षणिक एवं करियर मार्ग"
                      : "Academic & Career Pathways"}
                  </span>
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#1E1B18] sm:text-3xl">
                  {lang === "hi"
                    ? "रुचि बैच से स्नातकोत्तर (M.A.) एवं शिक्षक परीक्षा तैयारी तक"
                    : "From Foundation Batches to M.A. Music & Govt. Exam Readiness"}
                </h3>
              </div>
              {mode === "preview" && (
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C1C] hover:underline"
                >
                  <span>{t(UI_LABELS.viewAllCourses)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ACADEMIC_PATHWAYS.map((pathway) => (
                <div
                  key={pathway.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E6DAC4] bg-[#FDFBF7] p-5 transition-colors hover:border-[#C59B27]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold text-[#C59B27]">
                        {pathway.code}
                      </span>
                      <span className="rounded-full bg-[#F7EBEB] px-2.5 py-0.5 text-[10px] font-semibold text-[#7A1C1C]">
                        {t(pathway.duration)}
                      </span>
                    </div>
                    <h4 className="font-display mt-3 text-base font-bold leading-snug text-[#1E1B18]">
                      {t(pathway.title)}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#564D44]">
                      {t(pathway.description)}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E6DAC4]/80 pt-2.5 text-[11px] font-medium text-[#967111]">
                    {t(pathway.eligibility)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>

        {/* Dedicated Social Mission Highlight Box */}
        <MotionReveal className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-[#C59B27]/60 bg-gradient-to-br from-[#7A1C1C] via-[#6B1717] to-[#531111] p-7 text-[#FDFBF7] shadow-lg sm:p-9">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E5C158]/45 bg-[#E5C158]/15 px-3.5 py-1 text-xs font-semibold text-[#F6ECD2]">
                  <HeartHandshake className="h-4 w-4 text-[#E5C158]" />
                  <span>{t(SOCIAL_MISSION.eyebrow)}</span>
                </span>
                <h3 className="font-display mt-4 text-2xl font-bold leading-snug text-[#FDFBF7] sm:text-3xl">
                  {t(SOCIAL_MISSION.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5EFE6]/90 sm:text-base">
                  {t(SOCIAL_MISSION.description)}
                </p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {t(SOCIAL_MISSION.points).map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 rounded-xl border border-[#FDFBF7]/15 bg-[#FDFBF7]/[0.06] p-3 text-xs leading-relaxed text-[#FDFBF7]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C158]" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                <Link
                  href="/contact#admission-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C59B27] px-6 py-3.5 text-sm font-bold text-[#1E1B18] shadow-md transition-all hover:bg-[#D8AF3B]"
                >
                  <span>{t(SOCIAL_MISSION.cta)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="text-xs text-[#F6ECD2]/85 lg:text-right">
                  {lang === "hi"
                    ? "सीधे अवधपुरी एवं सिंधी कॉलोनी परिसर में परामर्श उपलब्ध"
                    : "Direct counseling available at Awadhpuri & Sindhi Colony campuses"}
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

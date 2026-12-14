"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ACHIEVEMENTS,
  UI_LABELS,
  type AchievementItem,
} from "@/data/content";
import { ClassicalDivider } from "@/components/ClassicalMotifs";
import { MotionReveal } from "@/components/MotionReveal";

type CategoryFilter = "all" | AchievementItem["category"];

const CATEGORY_ICONS: Record<AchievementItem["category"], React.ElementType> = {
  "youth-festival": Trophy,
  mahotsav: Flame,
  alumni: Users,
};

interface AchievementsSectionProps {
  mode?: "preview" | "full";
}

export function AchievementsSection({
  mode = "preview",
}: AchievementsSectionProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filters: { key: CategoryFilter; label: { hi: string; en: string } }[] = [
    { key: "all", label: { hi: "सभी उपलब्धियाँ", en: "All Milestones" } },
    {
      key: "youth-festival",
      label: { hi: "युवा उत्सव 2025–26", en: "Youth Festival 2025–26" },
    },
    {
      key: "mahotsav",
      label: { hi: "गुरु पूर्णिमा महोत्सव", en: "Guru Purnima Mahotsav" },
    },
    {
      key: "alumni",
      label: { hi: "पूर्व छात्र एवं चयन", en: "Alumni & Placements" },
    },
  ];

  const items =
    filter === "all"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter);

  return (
    <section
      id="achievements"
      className="bg-sandstone-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
            {lang === "hi"
              ? "उपलब्धियां, चयनित कलाकार एवं सांस्कृतिक उत्सव"
              : "Achievements, Selected Artists & Cultural Milestones"}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#1E1B18] sm:text-4xl">
            {lang === "hi"
              ? "मंच पर उत्कृष्टता और शासकीय-शैक्षणिक सफलता की परंपरा"
              : "Excellence on Stage & Proven Success in Music Careers"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#564D44] sm:text-base">
            {lang === "hi"
              ? "बरकतउल्ला विश्वविद्यालय युवा उत्सव 2025–26 में शानदार प्रदर्शन से लेकर वार्षिक गुरु पूर्णिमा महोत्सव और सैकड़ों चयनित पूर्व छात्रों तक — संगीतिका की साधना हर मंच पर गूँजती है।"
              : "From Barkatullah University Youth Festival 2025–26 honors to our annual Guru Purnima Mahotsav and hundreds of placed alumni, Sangeetika's discipline shines across every stage."}
          </p>
          <ClassicalDivider className="mt-6" />
        </MotionReveal>

        {/* Category filter chips */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {filters.map((chip) => {
            const active = filter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setFilter(chip.key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-[#7A1C1C] text-[#FDFBF7] shadow-sm"
                    : "border border-[#D8C59E] bg-[#FFFDF9] text-[#564D44] hover:border-[#C59B27] hover:text-[#7A1C1C]"
                }`}
              >
                {t(chip.label)}
              </button>
            );
          })}
        </div>

        {/* Showcase Cards */}
        <div
          className={`mt-10 grid gap-6 ${
            items.length === 1
              ? "mx-auto max-w-3xl grid-cols-1"
              : "lg:grid-cols-3"
          }`}
        >
          {items.map((item, idx) => {
            const Icon = CATEGORY_ICONS[item.category];
            return (
              <MotionReveal key={item.id} delay={idx * 0.08}>
                <article className="royal-card royal-card-hover flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EBEB] px-3 py-1 text-xs font-semibold text-[#7A1C1C]">
                        <Icon className="h-3.5 w-3.5 text-[#C59B27]" />
                        {t(item.categoryLabel)}
                      </span>
                      <span className="text-xs font-semibold text-[#967111]">
                        {t(item.year)}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-xl font-bold leading-snug text-[#1E1B18]">
                      {t(item.title)}
                    </h3>

                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#7A1C1C]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C59B27]" />
                      <span>{t(item.location)}</span>
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#564D44]">
                      {t(item.summary)}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#E6DAC4] pt-4">
                      {t(item.highlights).map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#1E1B18]/90 sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 rounded-xl bg-[#FDFBF7] px-3.5 py-2.5 text-xs font-medium text-[#967111] border border-[#E6DAC4]/80">
                    <Award className="h-4 w-4 shrink-0 text-[#7A1C1C]" />
                    <span>
                      {lang === "hi"
                        ? "संगीतिका संगीत महाविद्यालय, सीहोर"
                        : "Sangeetika Sangeet Mahavidyalaya, Sehore"}
                    </span>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {mode === "preview" && (
          <div className="mt-10 text-center">
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 rounded-full border border-[#7A1C1C] bg-[#FFFDF9] px-6 py-3 text-sm font-semibold text-[#7A1C1C] transition-all hover:bg-[#7A1C1C] hover:text-[#FDFBF7]"
            >
              <span>{t(UI_LABELS.viewAllAchievements)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

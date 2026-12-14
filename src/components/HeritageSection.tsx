"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Quote, Sparkles, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HERITAGE_TIMELINE, LEAD_GURU, UI_LABELS } from "@/data/content";
import {
  ClassicalDivider,
  MandalaMotif,
  SangeetikaSeal,
} from "@/components/ClassicalMotifs";
import { MotionReveal } from "@/components/MotionReveal";

interface HeritageSectionProps {
  mode?: "preview" | "full";
}

export function HeritageSection({ mode = "preview" }: HeritageSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section
      id="heritage"
      className="relative overflow-hidden bg-[#FDFBF7] py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute right-0 top-20 opacity-[0.08] select-none">
        <MandalaMotif className="h-[420px] w-[420px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
            {lang === "hi"
              ? "1980 से गौरवशाली संगीत यात्रा"
              : "A Revered Musical Journey Since 1980"}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#1E1B18] sm:text-4xl">
            {lang === "hi"
              ? "हमारी विरासत, संस्थापक स्मृति एवं गुरु-शिष्य परंपरा"
              : "Our Institutional Heritage & Living Guru-Shishya Lineage"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#564D44] sm:text-base">
            {lang === "hi"
              ? "स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी द्वारा रोपित संगीत-बीज आज चार दशकों से अधिक समय से सीहोर में शास्त्रीय कलाओं का वटवृक्ष बनकर पीढ़ियों को आलोकित कर रहा है।"
              : "Planted in 1980 by Late Pt. Shri Vasudev Prasad Mishra ji, Sangeetika has blossomed over four decades into Sehore's foremost sanctuary of classical music and university learning."}
          </p>
          <ClassicalDivider showSwaras className="mt-6" />
        </MotionReveal>

        {/* Heritage Timeline Cards */}
        <div className="relative mt-12">
          {/* Desktop timeline spine */}
          <div className="hidden lg:block absolute left-0 right-0 top-10 h-0.5 bg-gradient-to-r from-[#C59B27]/20 via-[#C59B27] to-[#7A1C1C]" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_TIMELINE.map((milestone, index) => (
              <MotionReveal key={milestone.year.en} delay={index * 0.08}>
                <article
                  className={`relative flex h-full flex-col rounded-3xl p-6 transition-all ${
                    milestone.highlight
                      ? "border-2 border-[#C59B27] bg-gradient-to-b from-[#FFFDF7] to-[#F6ECD2]/45 shadow-md"
                      : "royal-card royal-card-hover"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                        milestone.highlight
                          ? "bg-[#7A1C1C] text-[#F6ECD2]"
                          : "bg-[#F7EBEB] text-[#7A1C1C]"
                      }`}
                    >
                      {milestone.highlight && (
                        <Award className="h-3.5 w-3.5 text-[#E5C158]" />
                      )}
                      {t(milestone.year)}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#C59B27]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold leading-snug text-[#1E1B18]">
                    {t(milestone.title)}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#7A1C1C]">
                    {t(milestone.subtitle)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#564D44]">
                    {t(milestone.description)}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Lead Guru Spotlight Feature Card */}
        <MotionReveal className="mt-16">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#D8C59E] bg-[#FFFDF9] shadow-lg shadow-[#7A1C1C]/8">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#7A1C1C] via-[#C59B27] to-[#7A1C1C]" />
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:p-11">
              {/* Left Respectful Crest Column */}
              <div className="lg:col-span-4">
                <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-[#E6DAC4] bg-gradient-to-b from-[#F9F4EA] to-[#F2E6D4] p-7 text-center">
                  <div className="relative">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C59B27] bg-[#7A1C1C] shadow-md">
                      <SangeetikaSeal className="h-24 w-24" />
                    </div>
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#C59B27] bg-[#FFFDF9] px-3 py-0.5 text-[11px] font-bold text-[#7A1C1C] shadow-xs">
                      {lang === "hi" ? "प्रमुख गुरु" : "Principal Guru"}
                    </span>
                  </div>

                  <h3 className="font-display mt-6 text-xl font-bold text-[#1E1B18]">
                    {t(LEAD_GURU.name)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7A1C1C] font-medium">
                    {t(LEAD_GURU.role)}
                  </p>

                  <div className="mt-5 flex items-center gap-1 text-[#C59B27]">
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                </div>
              </div>

              {/* Right Tribute & Mentorship Column */}
              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F6ECD2] px-3.5 py-1 text-xs font-semibold text-[#967111]">
                    <Sparkles className="h-3.5 w-3.5 text-[#7A1C1C]" />
                    <span>{t(LEAD_GURU.eyebrow)}</span>
                  </span>

                  <blockquote className="relative mt-5 rounded-2xl border-l-4 border-[#7A1C1C] bg-[#FDFBF7] px-5 py-4">
                    <Quote className="mb-2 h-5 w-5 text-[#C59B27]" />
                    <p className="font-display text-base font-medium italic leading-relaxed text-[#1E1B18] sm:text-lg">
                      “{t(LEAD_GURU.quote)}”
                    </p>
                  </blockquote>

                  <p className="mt-5 text-sm leading-relaxed text-[#564D44] sm:text-base">
                    {t(LEAD_GURU.bio)}
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {t(LEAD_GURU.pillars).map((pillar) => (
                      <div
                        key={pillar.title}
                        className="rounded-2xl border border-[#E6DAC4] bg-[#FDFBF7] p-4"
                      >
                        <h4 className="font-display text-sm font-bold text-[#7A1C1C]">
                          {pillar.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#564D44]">
                          {pillar.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {mode === "preview" && (
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DAC4] pt-5">
                    <p className="text-xs text-[#564D44]">
                      {lang === "hi"
                        ? "गुरु-शिष्य परंपरा से जुड़कर अपनी संगीत साधना प्रारंभ करें।"
                        : "Begin your classical journey under time-honored personal mentorship."}
                    </p>
                    <Link
                      href="/heritage"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A1C1C] hover:text-[#5C1313]"
                    >
                      <span>{t(UI_LABELS.viewFullHeritage)}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

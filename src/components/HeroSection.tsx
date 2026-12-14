"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  HERO_CONTENT,
  SITE_INFO,
  TRUST_PILLARS,
  UI_LABELS,
} from "@/data/content";
import {
  ClassicalDivider,
  MandalaMotif,
  TanpuraMotif,
} from "@/components/ClassicalMotifs";

const PILLAR_ICONS = [Award, GraduationCap, Users, HeartHandshake];

export function HeroSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-classical-paper pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      {/* Subtle Mandala watermarks */}
      <div className="pointer-events-none absolute -right-28 -top-24 opacity-[0.14] select-none">
        <MandalaMotif className="h-[460px] w-[460px]" />
      </div>
      <div className="pointer-events-none absolute -left-36 bottom-12 opacity-[0.09] select-none">
        <MandalaMotif className="h-[360px] w-[360px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#C59B27]/50 bg-[#FFFDF9] px-4 py-1.5 shadow-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#7A1C1C]" />
              <span className="text-xs font-semibold leading-snug text-[#7A1C1C] sm:text-[13px]">
                {t(HERO_CONTENT.eyebrow)}
              </span>
            </div>

            {/* Monumental Display Headline */}
            <h1 className="font-display mt-6 text-3xl font-bold leading-[1.22] tracking-tight text-[#1E1B18] sm:text-4xl md:text-[2.85rem] lg:text-[3.1rem]">
              {t(HERO_CONTENT.headline)}
            </h1>

            {/* Ornamental Swara flourish */}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-0.5 w-14 rounded-full bg-[#7A1C1C]" />
              <span className="text-xs font-semibold tracking-[0.28em] text-[#967111]">
                {t(SITE_INFO.tagline)}
              </span>
            </div>

            {/* Subheadline */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#564D44] sm:text-lg">
              {t(HERO_CONTENT.subheadline)}
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/courses"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#7A1C1C] px-7 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-md transition-all hover:bg-[#5C1313] hover:shadow-lg sm:text-base"
              >
                <BookOpen className="h-4 w-4 text-[#E5C158]" />
                <span>{t(UI_LABELS.exploreCourses)}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#admission-inquiry"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#C59B27] bg-[#FFFDF9] px-7 py-3.5 text-sm font-semibold text-[#7A1C1C] transition-all hover:bg-[#F6ECD2]/60 sm:text-base"
              >
                <Sparkles className="h-4 w-4 text-[#C59B27]" />
                <span>{t(UI_LABELS.bookCounseling)}</span>
              </Link>
            </div>

            {/* Quick campus note */}
            <p className="mt-6 text-xs font-medium text-[#564D44] sm:text-sm">
              <span className="font-semibold text-[#7A1C1C]">
                {lang === "hi" ? "परिसर:" : "Campuses:"}
              </span>{" "}
              {lang === "hi"
                ? "सिंधी कॉलोनी एवं अवधपुरी (शासकीय कन्या महाविद्यालय के सामने), सीहोर (म.प्र.)"
                : "Sindhi Colony & Awadhpuri (Opp. Govt. Girls College), Sehore, Madhya Pradesh"}
            </p>
          </motion.div>

          {/* Right Classical Heritage Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-[2rem] border border-[#D8C59E] bg-[#FFFDF9] p-2.5 shadow-xl shadow-[#7A1C1C]/10">
              <div className="relative overflow-hidden rounded-[1.5rem] border border-[#E6DAC4] bg-gradient-to-b from-[#FDFBF7] via-[#F7EFE2] to-[#F3E7D4] px-6 py-8 text-center">
                {/* Mandala backdrop inside crest card */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.16]">
                  <MandalaMotif className="h-80 w-80" />
                </div>

                {/* Top seal strip */}
                <div className="relative flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#967111]">
                  <span>{lang === "hi" ? "स्थापना 1980" : "EST. 1980"}</span>
                  <span>AISHE: {SITE_INFO.aishe}</span>
                </div>

                {/* Center Tanpura illustration */}
                <div className="relative my-3 flex justify-center">
                  <TanpuraMotif className="h-56 w-32 drop-shadow-sm sm:h-64 sm:w-36" />
                </div>

                {/* Classical tagline & tribute */}
                <div className="relative space-y-2">
                  <p className="inline-block rounded-full border border-[#C59B27]/50 bg-[#FFFDF9]/90 px-4 py-1 text-xs font-semibold text-[#7A1C1C]">
                    {t(HERO_CONTENT.crestYears)}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#1E1B18] sm:text-2xl">
                    {t(HERO_CONTENT.crestLabel)}
                  </h2>
                  <p className="mx-auto max-w-xs text-xs leading-relaxed text-[#564D44]">
                    {t(HERO_CONTENT.crestSubnote)}
                  </p>
                </div>

                <ClassicalDivider showSwaras className="relative mt-5" />

                {/* Session ribbon */}
                <div className="relative mt-5 rounded-xl bg-[#7A1C1C] px-4 py-2.5 text-xs font-semibold text-[#FDFBF7] shadow-xs">
                  {t(SITE_INFO.sessions)}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Pillar Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.id}
                className="royal-card royal-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7EBEB] text-[#7A1C1C]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#F6ECD2] px-2.5 py-0.5 text-[11px] font-semibold text-[#967111]">
                      {t(pillar.metric)}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold leading-snug text-[#1E1B18]">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#564D44] sm:text-[13px]">
                    {t(pillar.description)}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

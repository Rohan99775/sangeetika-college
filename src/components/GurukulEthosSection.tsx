"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Flame, Music2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_INFO, UI_LABELS } from "@/data/content";
import { MotionReveal } from "@/components/MotionReveal";

const MOTTO_PILLARS = [
  {
    icon: Flame,
    word: { hi: "साधना", en: "Sadhana" },
    subtitle: { hi: "नियमित रियाज़ एवं गुरु-अनुशासन", en: "Disciplined Daily Riyaz" },
    body: {
      hi: "शास्त्रीय संगीत में शुद्धता केवल निरंतर अभ्यास और गुरु के सान्निध्य से आती है। संगीतिका में प्रत्येक विद्यार्थी को धैर्य, विनय और स्वर-लय की गहराई सिखाई जाती है।",
      en: "Purity in classical music is born of patient daily practice under a guru's watchful guidance. Every student learns humility, focus, and deep command of swara and laya.",
    },
  },
  {
    icon: BookOpen,
    word: { hi: "सफलता", en: "Safalta" },
    subtitle: { hi: "शैक्षणिक उपाधि एवं करियर निर्माण", en: "Academic & Career Excellence" },
    body: {
      hi: "RMTU ग्वालियर की मान्य उपाधियों, युवा उत्सव मंच और शासकीय संगीत शिक्षक परीक्षा तैयारी के माध्यम से विद्यार्थी अपनी कला को सम्मानजनक आजीविका का आधार बनाते हैं।",
      en: "Through RMTU Gwalior degrees, Youth Festival stages, and Government Music Teacher exam preparation, students transform artistic devotion into respected careers.",
    },
  },
  {
    icon: Music2,
    word: { hi: "संगीत", en: "Sangeet" },
    subtitle: { hi: "जीवंत भारतीय सांस्कृतिक धरोहर", en: "Living Cultural Heritage" },
    body: {
      hi: "गायन, वादन और कथक नृत्य का समन्वित स्वरूप — जो सीहोर की सांस्कृतिक चेतना को समृद्ध करता है और नई पीढ़ी को अपनी जड़ों से जोड़ता है।",
      en: "The harmonious union of vocal, instrumental, and Kathak dance traditions — enriching Sehore's cultural soul and connecting new generations to timeless roots.",
    },
  },
];

export function GurukulEthosSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="bg-sandstone-subtle py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
            {t(SITE_INFO.tagline)}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#1E1B18] sm:text-4xl">
            {lang === "hi"
              ? "हमारा आदर्श वाक्य — तीन स्तंभ"
              : "Our Guiding Motto — Three Timeless Pillars"}
          </h2>
        </MotionReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {MOTTO_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <MotionReveal key={pillar.word.en} delay={idx * 0.08}>
                <div className="royal-card royal-card-hover flex h-full flex-col rounded-3xl p-6 sm:p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7A1C1C] text-[#E5C158]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-bold text-[#7A1C1C]">
                    {t(pillar.word)}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#967111]">
                    {t(pillar.subtitle)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#564D44]">
                    {t(pillar.body)}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact#admission-form"
            className="inline-flex items-center gap-2 rounded-full bg-[#7A1C1C] px-7 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-md transition-all hover:bg-[#5C1313]"
          >
            <span>{t(UI_LABELS.bookCounseling)}</span>
            <ArrowRight className="h-4 w-4 text-[#E5C158]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

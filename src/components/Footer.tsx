"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Award, GraduationCap, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CAMPUS_LOCATIONS, NAV_ITEMS, SITE_INFO } from "@/data/content";
import { SangeetikaSeal } from "@/components/ClassicalMotifs";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="relative overflow-hidden border-t border-[#E6DAC4] bg-[#1E1B18] text-[#F5EFE6]">
      <div className="h-1 w-full bg-gradient-to-r from-[#7A1C1C] via-[#C59B27] to-[#7A1C1C]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Institutional Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-start gap-3.5">
              <SangeetikaSeal className="h-12 w-12 shrink-0" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#FDFBF7]">
                  {t(SITE_INFO.brand)}
                </h2>
                <p className="text-xs font-medium tracking-wider text-[#E5C158]">
                  {t(SITE_INFO.tagline)}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#D8CEC1]">
              {lang === "hi"
                ? "सन् 1980 से सीहोर में शास्त्रीय संगीत की गुरुकुल परंपरा और विश्वविद्यालयीन शिक्षा का संगम। राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय, ग्वालियर से संबद्ध।"
                : "Uniting India's classical Gurukul tradition with university-recognized performing arts education in Sehore since 1980. Affiliated to Raja Mansingh Tomar Music & Arts University, Gwalior."}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/40 bg-[#C59B27]/10 px-3 py-1 text-xs font-medium text-[#E5C158]">
                <Award className="h-3.5 w-3.5" />
                AISHE: {SITE_INFO.aishe}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDFBF7]/15 bg-[#FDFBF7]/5 px-3 py-1 text-xs font-medium text-[#F5EFE6]">
                <GraduationCap className="h-3.5 w-3.5 text-[#E5C158]" />
                {lang === "hi" ? "स्थापना 1980" : "Est. 1980"}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-base font-semibold text-[#E5C158]">
              {lang === "hi" ? "त्वरित लिंक" : "Quick Links"}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[#D8CEC1] transition-colors hover:text-[#E5C158]"
                  >
                    <span>{t(item.label)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Addresses */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-base font-semibold text-[#E5C158]">
              {lang === "hi" ? "परिसर एवं प्रवेश सत्र" : "Campuses & Admission Session"}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {CAMPUS_LOCATIONS.map((campus) => (
                <div
                  key={campus.id}
                  className="rounded-2xl border border-[#FDFBF7]/12 bg-[#FDFBF7]/[0.04] p-4"
                >
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#FDFBF7]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#E5C158]" />
                    <span>{t(campus.name)}</span>
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D8CEC1]">
                    {t(campus.address)}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-[#E5C158]/90">
                    {t(campus.timings)}
                  </p>
                </div>
              ))}
            </div>
            <p className="rounded-xl border border-[#C59B27]/30 bg-[#7A1C1C]/35 px-4 py-2.5 text-xs font-medium text-[#F6ECD2]">
              {t(SITE_INFO.sessions)}
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FDFBF7]/10 pt-6 text-xs text-[#B9AEA0] sm:flex-row">
          <p>
            © 1980–2026 {t(SITE_INFO.brand)}.{" "}
            {lang === "hi" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#E5C158]"
            >
              {lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#E5C158]"
            >
              {lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

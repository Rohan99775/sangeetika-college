"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, SITE_INFO, UI_LABELS } from "@/data/content";
import { SangeetikaSeal } from "@/components/ClassicalMotifs";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6DAC4]/90 bg-[#FDFBF7]/90 backdrop-blur-md">
      {/* Subtle heritage top bar */}
      <div className="bg-[#7A1C1C] text-[#FDFBF7]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 font-medium tracking-wide text-[#FDFBF7]/95">
            <Sparkles className="h-3.5 w-3.5 text-[#E5C158] shrink-0" />
            <span>{t(SITE_INFO.tagline)}</span>
            <span className="hidden text-[#E5C158]/70 sm:inline">|</span>
            <span className="hidden text-[#FDFBF7]/90 sm:inline">
              {t(SITE_INFO.sessions)}
            </span>
          </p>
          <p className="hidden text-[#F6ECD2] md:block">
            AISHE: {SITE_INFO.aishe} •{" "}
            {lang === "hi"
              ? "RMTU ग्वालियर से संबद्ध"
              : "Affiliated to RMTU, Gwalior"}
          </p>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 min-w-0"
          onClick={() => setMobileOpen(false)}
        >
          <SangeetikaSeal className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="min-w-0">
            <p className="font-display truncate text-base font-bold leading-tight text-[#7A1C1C] sm:text-lg">
              {t(SITE_INFO.brand)}
            </p>
            <p className="truncate text-[11px] font-medium tracking-wide text-[#967111] sm:text-xs">
              {t(SITE_INFO.tagline)}
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#F7EBEB] text-[#7A1C1C]"
                    : "text-[#1E1B18]/85 hover:bg-[#F5EFE6] hover:text-[#7A1C1C]"
                }`}
              >
                {t(item.label)}
                {active && (
                  <span className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-[#C59B27]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right controls: Language Toggle + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Prominent Bilingual Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-[#D8C59E] bg-[#F5EFE6] p-0.5 shadow-xs"
          >
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 ${
                lang === "hi"
                  ? "bg-[#7A1C1C] text-[#FDFBF7] shadow-xs"
                  : "text-[#564D44] hover:text-[#7A1C1C]"
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 ${
                lang === "en"
                  ? "bg-[#7A1C1C] text-[#FDFBF7] shadow-xs"
                  : "text-[#564D44] hover:text-[#7A1C1C]"
              }`}
            >
              EN
            </button>
          </div>

          {/* Primary CTA */}
          <Link
            href="/contact#admission-form"
            className="hidden items-center justify-center rounded-full bg-[#7A1C1C] px-4 py-2 text-xs font-semibold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#5C1313] hover:shadow-md sm:inline-flex lg:px-5 lg:py-2.5 lg:text-sm"
          >
            {t(UI_LABELS.admissionCta)}
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E6DAC4] bg-[#FFFDF9] text-[#7A1C1C] transition-colors hover:bg-[#F5EFE6] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#E6DAC4] bg-[#FDFBF7] lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#F7EBEB] text-[#7A1C1C] font-semibold"
                        : "text-[#1E1B18] hover:bg-[#F5EFE6]"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
              <Link
                href="/contact#admission-form"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#7A1C1C] px-4 py-3 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-colors hover:bg-[#5C1313]"
              >
                {t(UI_LABELS.admissionCta)}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

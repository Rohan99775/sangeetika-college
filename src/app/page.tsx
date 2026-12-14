import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { DisciplinesSection } from "@/components/DisciplinesSection";
import { HeritageSection } from "@/components/HeritageSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { AdmissionSection } from "@/components/AdmissionSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DisciplinesSection mode="preview" />
      <HeritageSection mode="preview" />
      <AchievementsSection mode="preview" />
      <AdmissionSection sectionId="admission-inquiry" />
    </>
  );
}

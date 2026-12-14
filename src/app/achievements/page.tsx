import type { Metadata } from "next";
import React from "react";
import { PageBanner } from "@/components/PageBanner";
import { AchievementsSection } from "@/components/AchievementsSection";
import { AdmissionSection } from "@/components/AdmissionSection";

export const metadata: Metadata = {
  title: "Achievements & Milestones | उपलब्धियां",
  description:
    "Barkatullah University Youth Festival 2025–26 honors, annual Guru Purnima Mahotsav at Sindhi Colony Sehore, and hundreds of alumni placed in government music teaching and performing arts.",
};

export default function AchievementsPage() {
  return (
    <>
      <PageBanner
        breadcrumb={{ hi: "उपलब्धियां", en: "Achievements" }}
        eyebrow={{
          hi: "गौरवशाली परिणाम एवं सांस्कृतिक उत्सव",
          en: "Distinguished Honors & Cultural Celebrations",
        }}
        title={{
          hi: "उपलब्धियां, चयनित कलाकार एवं प्रमुख महोत्सव",
          en: "Achievements, Selected Artists & Recent Milestones",
        }}
        description={{
          hi: "युवा उत्सव 2025–26 की गौरवपूर्ण सफलताएँ, सिंधी कॉलोनी सीहोर का वार्षिक गुरु पूर्णिमा महोत्सव और शासकीय व मंचीय क्षेत्र में प्रतिष्ठित पूर्व छात्रों की परंपरा।",
          en: "Celebrating Youth Festival 2025–26 achievements, our annual Guru Purnima Mahotsav in Sindhi Colony, Sehore, and hundreds of alumni thriving in government teaching and performance careers.",
        }}
      />
      <AchievementsSection mode="full" />
      <AdmissionSection sectionId="achievements-inquiry" />
    </>
  );
}

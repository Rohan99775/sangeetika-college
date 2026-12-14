import type { Metadata } from "next";
import React from "react";
import { PageBanner } from "@/components/PageBanner";
import { DisciplinesSection } from "@/components/DisciplinesSection";
import { AdmissionSection } from "@/components/AdmissionSection";

export const metadata: Metadata = {
  title: "Courses & Academic Programs | संगीत पाठ्यक्रम",
  description:
    "Explore Classical Vocal, Tabla, Kathak Dance, and Instrumental courses — Foundation, Diploma, BPA, M.A. Music (RMTU Gwalior), and Free Education Schemes at Sangeetika Sangeet Mahavidyalaya, Sehore.",
};

export default function CoursesPage() {
  return (
    <>
      <PageBanner
        breadcrumb={{ hi: "संगीत पाठ्यक्रम", en: "Courses" }}
        eyebrow={{
          hi: "RMTU ग्वालियर से संबद्ध • AISHE: C-29475",
          en: "Affiliated to RMTU, Gwalior • AISHE: C-29475",
        }}
        title={{
          hi: "संगीत पाठ्यक्रम एवं शैक्षणिक संकाय",
          en: "Classical Disciplines & University Academic Programs",
        }}
        description={{
          hi: "शास्त्रीय गायन, तबला वादन, कथक नृत्य एवं वाद्य संगीत में प्रारंभिक बैच से लेकर डिप्लोमा, BPA, M.A. संगीत एवं शासकीय परीक्षा मार्गदर्शन तक प्रमाणित शिक्षा।",
          en: "Certified training across Classical Vocal, Tabla, Kathak Dance, and Instrumental Music — spanning Hobby/Foundation batches, Diploma, BPA, M.A. Music, and exam preparation.",
        }}
      />
      <DisciplinesSection mode="full" />
      <AdmissionSection sectionId="courses-inquiry" />
    </>
  );
}

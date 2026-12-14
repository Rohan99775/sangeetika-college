import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageBanner } from "@/components/PageBanner";
import { AdmissionSection } from "@/components/AdmissionSection";
import {
  AdmissionFaqSection,
  ContactFormWithParams,
} from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact & Admission | संपर्क एवं प्रवेश",
  description:
    "Submit an Admission Inquiry for Academic Sessions 2025–26 & 2026–27 at Sangeetika Sangeet Mahavidyalaya, Sindhi Colony & Awadhpuri (Opp. Govt. Girls College), Sehore, MP.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        breadcrumb={{ hi: "संपर्क एवं प्रवेश", en: "Contact & Admission" }}
        eyebrow={{
          hi: "सत्र 2025–26 एवं 2026–27 प्रवेश प्रारंभ",
          en: "Admissions Open • Session 2025–26 & 2026–27",
        }}
        title={{
          hi: "प्रवेश परामर्श एवं परिसर संपर्क",
          en: "Admission Counseling & Campus Contact",
        }}
        description={{
          hi: "सिंधी कॉलोनी एवं अवधपुरी (शासकीय कन्या महाविद्यालय के सामने), सीहोर में प्रत्यक्ष भेंट अथवा नीचे दिए गए फॉर्म द्वारा प्रवेश परामर्श प्राप्त करें।",
          en: "Reach out for personalized course counseling via the admission form below or visit our Sindhi Colony & Awadhpuri (Opp. Govt. Girls College) campuses in Sehore.",
        }}
      />

      <Suspense fallback={<AdmissionSection sectionId="admission-inquiry" />}>
        <ContactFormWithParams />
      </Suspense>

      <AdmissionFaqSection />
    </>
  );
}

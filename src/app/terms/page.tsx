import type { Metadata } from "next";
import React from "react";
import { LegalDocumentView } from "@/components/LegalDocumentView";

export const metadata: Metadata = {
  title: "Terms & Conditions | नियम एवं शर्तें",
  description:
    "Institutional Terms & Conditions for Sangeetika Sangeet Mahavidyalaya, Sehore academic programs, university affiliation, and admission inquiries.",
};

const TERMS_SECTIONS = [
  {
    heading: {
      hi: "1. शैक्षणिक संबद्धता एवं प्रवेश नियम",
      en: "1. Academic Affiliation & Admission Guidelines",
    },
    body: {
      hi: "संगीतिका संगीत महाविद्यालय, सीहोर (AISHE: C-29475) राजा मानसिंह तोमर संगीत एवं कला विश्वविद्यालय (RMTU), ग्वालियर से संबद्ध है। डिप्लोमा, स्नातक (BPA) एवं स्नातकोत्तर (M.A. संगीत) पाठ्यक्रमों में प्रवेश विश्वविद्यालय के अद्यतन नियमों, पात्रता मानदंडों और निर्धारित तिथियों के अधीन होते हैं।",
      en: "Sangeetika Sangeet Mahavidyalaya, Sehore (AISHE: C-29475) is affiliated with Raja Mansingh Tomar Music & Arts University (RMTU), Gwalior. Admissions to Diploma, BPA, and M.A. Music programs follow prevailing university eligibility criteria and academic calendars.",
    },
  },
  {
    heading: {
      hi: "2. ऑनलाइन पूछताछ का स्वरूप",
      en: "2. Nature of Online Admission Inquiry",
    },
    body: {
      hi: "इस वेबसाइट पर प्रवेश पूछताछ फॉर्म जमा करना केवल परामर्श एवं प्रारंभिक पंजीयन अनुरोध है। अंतिम प्रवेश, बैच आवंटन एवं शुल्क/निःशुल्क योजना सत्यापन परिसर में दस्तावेज़ जाँच के उपरांत सुनिश्चित किया जाता है।",
      en: "Submitting the Admission Inquiry form on this website constitutes a counseling request only. Final admission, batch allocation, and Free Education Scheme verification are completed in person at the Sehore campus.",
    },
  },
  {
    heading: {
      hi: "3. गुरुकुल अनुशासन एवं उपस्थिति",
      en: "3. Gurukul Discipline & Attendance",
    },
    body: {
      hi: "नियमित रियाज़, समयबद्ध उपस्थिति तथा गुरु-शिष्य परंपरा के अनुरूप मर्यादित आचरण सभी विद्यार्थियों से अपेक्षित है। विश्वविद्यालयीन प्रायोगिक एवं सैद्धांतिक परीक्षाओं हेतु न्यूनतम उपस्थिति अनिवार्य है।",
      en: "Regular riyaz, punctual attendance, and respectful conduct honoring the Guru-Shishya tradition are expected of all learners. Meeting university attendance requirements is essential for practical and theory examinations.",
    },
  },
  {
    heading: {
      hi: "4. वेबसाइट सामग्री का उपयोग",
      en: "4. Institutional Content Ownership",
    },
    body: {
      hi: "इस वेबसाइट पर प्रस्तुत समस्त संस्थागत विवरण, विरासत अभिलेख एवं पाठ्यक्रम रूपरेखा संगीतिका संगीत महाविद्यालय, सीहोर के आधिकारिक सूचनात्मक उद्देश्य हेतु प्रकाशित हैं।",
      en: "All institutional records, heritage chronicles, and curriculum descriptions presented on this website are published for official informational purposes by Sangeetika Sangeet Mahavidyalaya, Sehore.",
    },
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentView
      breadcrumb={{ hi: "नियम एवं शर्तें", en: "Terms & Conditions" }}
      eyebrow={{
        hi: "शैक्षणिक एवं संस्थागत दिशानिर्देश",
        en: "Academic & Institutional Guidelines",
      }}
      title={{
        hi: "नियम एवं शर्तें (Terms & Conditions)",
        en: "Terms & Conditions",
      }}
      description={{
        hi: "संगीतिका संगीत महाविद्यालय, सीहोर में प्रवेश प्रक्रिया, RMTU संबद्धता और वेबसाइट उपयोग से संबंधित मानक दिशानिर्देश।",
        en: "Standard guidelines governing admission inquiries, RMTU-affiliated courses, and usage of the Sangeetika Sangeet Mahavidyalaya, Sehore website.",
      }}
      updatedAt={{
        hi: "प्रभावी सत्र: 2025–26 एवं 2026–27",
        en: "Effective Academic Sessions: 2025–26 & 2026–27",
      }}
      sections={TERMS_SECTIONS}
    />
  );
}

import type { Metadata } from "next";
import React from "react";
import { LegalDocumentView } from "@/components/LegalDocumentView";

export const metadata: Metadata = {
  title: "Privacy Policy | गोपनीयता नीति",
  description:
    "Privacy Policy for Sangeetika Sangeet Mahavidyalaya, Sehore admission inquiries and institutional website.",
};

const PRIVACY_SECTIONS = [
  {
    heading: {
      hi: "1. एकत्र की जाने वाली जानकारी",
      en: "1. Information You Provide",
    },
    body: {
      hi: "जब आप हमारी वेबसाइट पर प्रवेश पूछताछ फॉर्म भरते हैं, तो आप स्वेच्छा से विद्यार्थी का नाम, मोबाइल/WhatsApp नंबर, पसंदीदा संगीत विधा, पाठ्यक्रम स्तर और संदेश प्रदान करते हैं। यह जानकारी केवल प्रवेश परामर्श और शैक्षणिक मार्गदर्शन प्रदान करने के लिए उपयोग की जाती है।",
      en: "When you fill out the Admission Inquiry form on this website, you voluntarily provide the student's name, mobile/WhatsApp number, preferred discipline, program level, and optional message. This information is used solely for admission counseling and academic guidance.",
    },
  },
  {
    heading: {
      hi: "2. डेटा का उपयोग एवं गोपनीयता",
      en: "2. How Inquiry Data Is Used",
    },
    body: {
      hi: "संगीतिका संगीत महाविद्यालय, सीहोर विद्यार्थियों या अभिभावकों का कोई भी व्यक्तिगत विवरण किसी तृतीय पक्ष को बेचता या साझा नहीं करता है। WhatsApp बटन का उपयोग करने पर संदेश सीधे आपके उपकरण से खुलता है।",
      en: "Sangeetika Sangeet Mahavidyalaya, Sehore never sells or rents student or parent details to third parties. Choosing the 'Send via WhatsApp' action opens a pre-filled message directly from your own device.",
    },
  },
  {
    heading: {
      hi: "3. भाषा प्राथमिकता एवं ब्राउज़र संग्रहण",
      en: "3. Language Preference Storage",
    },
    body: {
      hi: "आपकी चयनित भाषा (हिन्दी या English) को याद रखने के लिए वेबसाइट आपके ब्राउज़र के स्थानीय स्टोरेज (localStorage) का उपयोग करती है। इसमें कोई संवेदनशील या व्यक्तिगत पहचान योग्य जानकारी संग्रहीत नहीं होती है।",
      en: "This website stores your chosen display language (Hindi or English) in your browser's localStorage purely to preserve your reading preference. No sensitive personal identifiers or tracking cookies are stored.",
    },
  },
  {
    heading: {
      hi: "4. परिसर संपर्क",
      en: "4. Campus Contact for Privacy Queries",
    },
    body: {
      hi: "गोपनीयता या प्रवेश अभिलेखों से संबंधित किसी भी प्रश्न के लिए आप सीधे हमारे अवधपुरी (शासकीय कन्या महाविद्यालय के सामने) अथवा सिंधी कॉलोनी, सीहोर परिसर में संपर्क कर सकते हैं।",
      en: "For any privacy or admission-record questions, please visit our Awadhpuri (Opp. Govt. Girls College) or Sindhi Colony campus in Sehore, Madhya Pradesh.",
    },
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentView
      breadcrumb={{ hi: "गोपनीयता नीति", en: "Privacy Policy" }}
      eyebrow={{
        hi: "संस्थान की पारदर्शिता नीति",
        en: "Institutional Transparency",
      }}
      title={{
        hi: "गोपनीयता नीति (Privacy Policy)",
        en: "Privacy Policy",
      }}
      description={{
        hi: "संगीतिका संगीत महाविद्यालय, सीहोर द्वारा प्रवेश पूछताछ और वेबसाइट उपयोग के दौरान विद्यार्थी जानकारी की सुरक्षा का विवरण।",
        en: "How Sangeetika Sangeet Mahavidyalaya, Sehore handles admission inquiry details and website preferences.",
      }}
      updatedAt={{
        hi: "प्रभावी सत्र: 2025–26 एवं 2026–27",
        en: "Effective Academic Sessions: 2025–26 & 2026–27",
      }}
      sections={PRIVACY_SECTIONS}
    />
  );
}

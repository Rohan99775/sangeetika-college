import type { Metadata } from "next";
import React from "react";
import { PageBanner } from "@/components/PageBanner";
import { HeritageSection } from "@/components/HeritageSection";
import { GurukulEthosSection } from "@/components/GurukulEthosSection";

export const metadata: Metadata = {
  title: "Heritage & Guru Parampara | विरासत एवं गुरु",
  description:
    "Discover the 45+ year legacy of Sangeetika Sangeet Mahavidyalaya, Sehore — founded in 1980 by Late Pt. Shri Vasudev Prasad Mishra ji and led by Principal Guru Shri Mangilal Thakur ji.",
};

export default function HeritagePage() {
  return (
    <>
      <PageBanner
        breadcrumb={{ hi: "विरासत एवं गुरु", en: "Heritage & Guru" }}
        eyebrow={{
          hi: "स्थापना 1980 • 45+ वर्षों की साधना",
          en: "Est. 1980 • 45+ Years of Devotion",
        }}
        title={{
          hi: "संगीतिका की विरासत एवं गुरु-शिष्य परंपरा",
          en: "Institutional Heritage & Guru-Shishya Parampara",
        }}
        description={{
          hi: "स्वर्गीय पं. श्री वासुदेव प्रसाद मिश्रा जी की अमर संगीत विरासत, जून 2025 का मरणोपरांत 'संगीत विद् सम्मान' तथा प्रमुख गुरु श्री मांगीलाल ठाकुर जी के आजीवन समर्पण की गाथा।",
          en: "The inspiring journey from our 1980 founding by Late Pt. Shri Vasudev Prasad Mishra ji and the June 2025 posthumous Sangeet Vid Samman to Principal Guru Shri Mangilal Thakur ji's lifelong mentorship.",
        }}
      />
      <HeritageSection mode="full" />
      <GurukulEthosSection />
    </>
  );
}

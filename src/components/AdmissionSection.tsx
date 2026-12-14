"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CAMPUS_LOCATIONS, FORM_OPTIONS, SITE_INFO } from "@/data/content";
import { ClassicalDivider } from "@/components/ClassicalMotifs";
import { MotionReveal } from "@/components/MotionReveal";

interface FormDataState {
  studentName: string;
  mobile: string;
  discipline: string;
  programLevel: string;
  message: string;
}

interface FormErrors {
  studentName?: string;
  mobile?: string;
  discipline?: string;
  programLevel?: string;
}

interface AdmissionSectionProps {
  defaultDiscipline?: string;
  sectionId?: string;
}

export function AdmissionSection({
  defaultDiscipline = "vocal",
  sectionId = "admission-inquiry",
}: AdmissionSectionProps) {
  const { lang, t } = useLanguage();

  const validDefaultDiscipline = FORM_OPTIONS.disciplines.some(
    (d) => d.value === defaultDiscipline
  )
    ? defaultDiscipline
    : "vocal";

  const [formData, setFormData] = useState<FormDataState>({
    studentName: "",
    mobile: "",
    discipline: validDefaultDiscipline,
    programLevel: "diploma",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedDisciplineLabel =
    FORM_OPTIONS.disciplines.find((d) => d.value === formData.discipline)
      ?.label ?? FORM_OPTIONS.disciplines[0].label;

  const selectedLevelLabel =
    FORM_OPTIONS.levels.find((l) => l.value === formData.programLevel)?.label ??
    FORM_OPTIONS.levels[0].label;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const cleanedName = formData.studentName.trim();
    const digitsOnly = formData.mobile.replace(/\D/g, "");
    const normalizedMobile =
      digitsOnly.length === 12 && digitsOnly.startsWith("91")
        ? digitsOnly.slice(2)
        : digitsOnly;

    if (cleanedName.length < 2) {
      nextErrors.studentName =
        lang === "hi"
          ? "कृपया विद्यार्थी का पूरा नाम दर्ज करें।"
          : "Please enter the student's full name.";
    }

    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      nextErrors.mobile =
        lang === "hi"
          ? "कृपया 10 अंकों का वैध मोबाइल / WhatsApp नंबर दर्ज करें।"
          : "Please enter a valid 10-digit Indian mobile / WhatsApp number.";
    }

    if (!formData.discipline) {
      nextErrors.discipline =
        lang === "hi"
          ? "कृपया संगीत विधा चुनें।"
          : "Please select a preferred discipline.";
    }

    if (!formData.programLevel) {
      nextErrors.programLevel =
        lang === "hi"
          ? "कृपया पाठ्यक्रम स्तर चुनें।"
          : "Please select a program level.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const text =
      lang === "hi"
        ? [
            "नमस्ते, मैं संगीतिका संगीत महाविद्यालय, सीहोर में प्रवेश परामर्श हेतु जानकारी चाहता/चाहती हूँ।",
            `• विद्यार्थी का नाम: ${formData.studentName.trim() || "—"}`,
            `• मोबाइल / WhatsApp: ${formData.mobile.trim() || "—"}`,
            `• पसंदीदा विधा: ${selectedDisciplineLabel.hi}`,
            `• पाठ्यक्रम स्तर: ${selectedLevelLabel.hi}`,
            formData.message.trim()
              ? `• संदेश: ${formData.message.trim()}`
              : null,
          ]
            .filter(Boolean)
            .join("\n")
        : [
            "Namaste, I would like Admission Counseling for Sangeetika Sangeet Mahavidyalaya, Sehore.",
            `• Student Name: ${formData.studentName.trim() || "—"}`,
            `• Mobile / WhatsApp: ${formData.mobile.trim() || "—"}`,
            `• Preferred Discipline: ${selectedDisciplineLabel.en}`,
            `• Program Level: ${selectedLevelLabel.en}`,
            formData.message.trim()
              ? `• Message: ${formData.message.trim()}`
              : null,
          ]
            .filter(Boolean)
            .join("\n");

    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setFormData({
      studentName: "",
      mobile: "",
      discipline: validDefaultDiscipline,
      programLevel: "diploma",
      message: "",
    });
  };

  return (
    <section id={sectionId} className="bg-[#FDFBF7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#967111]">
            {lang === "hi"
              ? "प्रवेश एवं करियर परामर्श"
              : "Admissions & Personal Counseling"}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#1E1B18] sm:text-4xl">
            {lang === "hi"
              ? "अपनी संगीत साधना की शुरुआत आज ही करें"
              : "Begin Your Classical Music Journey Today"}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#564D44] sm:text-base">
            {lang === "hi"
              ? "प्रारंभिक बैच, विश्वविद्यालयीन डिप्लोमा/डिग्री अथवा निर्धन विद्यार्थियों हेतु निःशुल्क शिक्षा योजना की जानकारी के लिए नीचे दिया गया प्रवेश पूछताछ फॉर्म भरें।"
              : "Fill in the admission inquiry form below for Hobby/Foundation batches, RMTU Diploma/BPA/M.A. programs, or our Free Education Scheme for deserving students."}
          </p>
          <ClassicalDivider className="mt-6" />
        </MotionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Campus & Session Details */}
          <MotionReveal className="space-y-5 lg:col-span-5">
            {/* Admissions Open Highlight */}
            <div className="rounded-3xl border border-[#C59B27]/50 bg-gradient-to-br from-[#7A1C1C] to-[#5B1313] p-6 text-[#FDFBF7] shadow-md">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C59B27]/20 px-3 py-1 text-xs font-semibold text-[#F6ECD2]">
                <CalendarCheck className="h-4 w-4 text-[#E5C158]" />
                <span>
                  {lang === "hi" ? "प्रवेश प्रारंभ" : "Admissions Open"}
                </span>
              </div>
              <h3 className="font-display mt-3 text-xl font-bold leading-snug">
                {t(SITE_INFO.sessions)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#F5EFE6]/85 sm:text-sm">
                {lang === "hi"
                  ? "प्रातः एवं सायंकालीन कक्षाएँ • प्रत्यक्ष गुरु-शिष्य मार्गदर्शन • विश्वविद्यालयीन पंजीयन सहयोग"
                  : "Morning & Evening batches • Direct Guru-Shishya mentorship • University enrollment guidance"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-[#F6ECD2]">
                <span className="rounded-full border border-[#E5C158]/40 bg-[#FDFBF7]/10 px-3 py-1">
                  AISHE: {SITE_INFO.aishe}
                </span>
                <span className="rounded-full border border-[#E5C158]/40 bg-[#FDFBF7]/10 px-3 py-1">
                  {lang === "hi" ? "RMTU ग्वालियर संबद्ध" : "RMTU Gwalior"}
                </span>
              </div>
            </div>

            {/* Campus Cards */}
            <div className="space-y-4">
              {CAMPUS_LOCATIONS.map((campus) => (
                <div
                  key={campus.id}
                  className="royal-card rounded-2xl p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7EBEB] text-[#7A1C1C]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-[#1E1B18]">
                        {t(campus.name)}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#7A1C1C]">
                        {t(campus.address)}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#564D44]">
                        {t(campus.focus)}
                      </p>
                      <p className="mt-2 inline-block rounded-full bg-[#F6ECD2] px-2.5 py-0.5 text-[11px] font-semibold text-[#967111]">
                        {t(campus.timings)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Affiliation Note */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#E6DAC4] bg-[#F5EFE6]/70 p-4 text-xs leading-relaxed text-[#564D44]">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#7A1C1C]" />
              <p>
                {lang === "hi"
                  ? "नियमित कक्षाओं एवं निःशुल्क शिक्षा योजना के संबंध में विद्यार्थी अभिभावकों सहित सीधे परिसर में प्रमुख गुरु जी से भेंट कर परामर्श प्राप्त कर सकते हैं।"
                  : "Students and parents are welcome to visit either Sehore campus in person for aptitude counseling, university degree details, and Free Education Scheme guidance."}
              </p>
            </div>
          </MotionReveal>

          {/* Right Interactive Admission Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div
              id="admission-form"
              className="royal-card rounded-3xl p-6 sm:p-8 lg:p-9"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 py-4 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F6ECD2] text-[#7A1C1C] ring-8 ring-[#F6ECD2]/40">
                      <CheckCircle2 className="h-9 w-9 text-[#7A1C1C]" />
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EBEB] px-3 py-1 text-xs font-semibold text-[#7A1C1C]">
                        <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
                        {lang === "hi"
                          ? "पूछताछ सफलतापूर्वक तैयार"
                          : "Inquiry Ready & Confirmed"}
                      </span>
                      <h3 className="font-display mt-3 text-2xl font-bold text-[#1E1B18]">
                        {lang === "hi"
                          ? "धन्यवाद! आपका प्रवेश विवरण सहेजा गया है"
                          : "Thank You! Your Admission Inquiry is Recorded"}
                      </h3>
                      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#564D44]">
                        {lang === "hi"
                          ? "शीघ्र परामर्श के लिए नीचे दिए गए बटन से यह विवरण सीधे WhatsApp पर साझा करें अथवा हमारे अवधपुरी / सिंधी कॉलोनी परिसर में पधारें।"
                          : "For faster counseling, share your pre-filled inquiry directly via WhatsApp below or visit our Awadhpuri / Sindhi Colony campus in Sehore."}
                      </p>
                    </div>

                    {/* Inquiry Receipt Summary */}
                    <div className="mx-auto max-w-lg rounded-2xl border border-[#E6DAC4] bg-[#FDFBF7] p-5 text-left text-sm">
                      <dl className="grid gap-2.5 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-medium text-[#967111]">
                            {lang === "hi" ? "विद्यार्थी का नाम" : "Student Name"}
                          </dt>
                          <dd className="font-semibold text-[#1E1B18]">
                            {formData.studentName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#967111]">
                            {lang === "hi"
                              ? "मोबाइल / WhatsApp"
                              : "Mobile / WhatsApp"}
                          </dt>
                          <dd className="font-semibold text-[#1E1B18]">
                            {formData.mobile}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#967111]">
                            {lang === "hi" ? "पसंदीदा विधा" : "Discipline"}
                          </dt>
                          <dd className="font-semibold text-[#1E1B18]">
                            {t(selectedDisciplineLabel)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-medium text-[#967111]">
                            {lang === "hi" ? "पाठ्यक्रम स्तर" : "Program Level"}
                          </dt>
                          <dd className="font-semibold text-[#1E1B18]">
                            {t(selectedLevelLabel)}
                          </dd>
                        </div>
                        {formData.message.trim() && (
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-medium text-[#967111]">
                              {lang === "hi" ? "संदेश" : "Message"}
                            </dt>
                            <dd className="text-xs leading-relaxed text-[#564D44]">
                              {formData.message}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1E7E45] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#176537]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === "hi"
                            ? "WhatsApp पर विवरण भेजें"
                            : "Send via WhatsApp"}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D8C59E] bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#7A1C1C] transition-colors hover:bg-[#F5EFE6]"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>
                          {lang === "hi"
                            ? "नई पूछताछ भरें"
                            : "Submit Another Inquiry"}
                        </span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="border-b border-[#E6DAC4] pb-4">
                      <h3 className="font-display text-xl font-bold text-[#1E1B18] sm:text-2xl">
                        {lang === "hi"
                          ? "प्रवेश एवं परामर्श पूछताछ फॉर्म"
                          : "Admission & Counseling Inquiry Form"}
                      </h3>
                      <p className="mt-1 text-xs text-[#564D44] sm:text-sm">
                        {lang === "hi"
                          ? "सत्र 2025–26 एवं 2026–27 हेतु त्वरित प्रवेश मार्गदर्शन प्राप्त करें।"
                          : "Receive personalized course and admission guidance for Sessions 2025–26 & 2026–27."}
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Student Name */}
                      <div>
                        <label
                          htmlFor="studentName"
                          className="block text-xs font-semibold text-[#1E1B18] sm:text-sm"
                        >
                          {lang === "hi" ? "विद्यार्थी का नाम *" : "Student Name *"}
                        </label>
                        <input
                          id="studentName"
                          name="studentName"
                          type="text"
                          required
                          value={formData.studentName}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              studentName: e.target.value,
                            }));
                            if (errors.studentName) {
                              setErrors((prev) => ({
                                ...prev,
                                studentName: undefined,
                              }));
                            }
                          }}
                          placeholder={
                            lang === "hi"
                              ? "जैसे: आरव शर्मा"
                              : "e.g. Aarav Sharma"
                          }
                          className={`mt-1.5 w-full rounded-xl border bg-[#FDFBF7] px-4 py-3 text-sm text-[#1E1B18] placeholder:text-[#9A8E80] focus:outline-none focus:ring-2 ${
                            errors.studentName
                              ? "border-red-600 focus:ring-red-200"
                              : "border-[#D8C59E] focus:border-[#7A1C1C] focus:ring-[#C59B27]/25"
                          }`}
                        />
                        {errors.studentName && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.studentName}
                          </p>
                        )}
                      </div>

                      {/* Mobile / WhatsApp Number */}
                      <div>
                        <label
                          htmlFor="mobile"
                          className="block text-xs font-semibold text-[#1E1B18] sm:text-sm"
                        >
                          {lang === "hi"
                            ? "मोबाइल / WhatsApp नंबर *"
                            : "Mobile / WhatsApp Number *"}
                        </label>
                        <input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          required
                          value={formData.mobile}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              mobile: e.target.value,
                            }));
                            if (errors.mobile) {
                              setErrors((prev) => ({
                                ...prev,
                                mobile: undefined,
                              }));
                            }
                          }}
                          placeholder={
                            lang === "hi"
                              ? "10 अंकों का मोबाइल नंबर"
                              : "10-digit mobile number"
                          }
                          className={`mt-1.5 w-full rounded-xl border bg-[#FDFBF7] px-4 py-3 text-sm text-[#1E1B18] placeholder:text-[#9A8E80] focus:outline-none focus:ring-2 ${
                            errors.mobile
                              ? "border-red-600 focus:ring-red-200"
                              : "border-[#D8C59E] focus:border-[#7A1C1C] focus:ring-[#C59B27]/25"
                          }`}
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.mobile}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Preferred Discipline */}
                      <div>
                        <label
                          htmlFor="discipline"
                          className="block text-xs font-semibold text-[#1E1B18] sm:text-sm"
                        >
                          {lang === "hi"
                            ? "पसंदीदा संगीत विधा *"
                            : "Preferred Discipline *"}
                        </label>
                        <select
                          id="discipline"
                          name="discipline"
                          value={formData.discipline}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              discipline: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#D8C59E] bg-[#FDFBF7] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#7A1C1C] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/25"
                        >
                          {FORM_OPTIONS.disciplines.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {t(opt.label)}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Program Level */}
                      <div>
                        <label
                          htmlFor="programLevel"
                          className="block text-xs font-semibold text-[#1E1B18] sm:text-sm"
                        >
                          {lang === "hi"
                            ? "पाठ्यक्रम स्तर *"
                            : "Program Level *"}
                        </label>
                        <select
                          id="programLevel"
                          name="programLevel"
                          value={formData.programLevel}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              programLevel: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#D8C59E] bg-[#FDFBF7] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#7A1C1C] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/25"
                        >
                          {FORM_OPTIONS.levels.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {t(opt.label)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-[#1E1B18] sm:text-sm"
                      >
                        {lang === "hi"
                          ? "संदेश / विशेष प्रश्न (वैकल्पिक)"
                          : "Message / Specific Query (Optional)"}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder={
                          lang === "hi"
                            ? "बैच समय, पूर्व संगीत अनुभव अथवा निःशुल्क शिक्षा योजना से जुड़ा कोई प्रश्न लिखें..."
                            : "Share preferred batch timing, prior experience, or ask about our Free Education Scheme..."
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#D8C59E] bg-[#FDFBF7] px-4 py-3 text-sm text-[#1E1B18] placeholder:text-[#9A8E80] focus:border-[#7A1C1C] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/25"
                      />
                    </div>

                    {/* Submit & WhatsApp Quick Action */}
                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7A1C1C] px-6 py-3.5 text-sm font-semibold text-[#FDFBF7] shadow-md transition-all hover:bg-[#5C1313]"
                      >
                        <Send className="h-4 w-4 text-[#E5C158]" />
                        <span>
                          {lang === "hi"
                            ? "प्रवेश पूछताछ दर्ज करें"
                            : "Submit Admission Inquiry"}
                        </span>
                      </button>

                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E7E45]/40 bg-[#EFFAF3] px-5 py-3.5 text-sm font-semibold text-[#176537] transition-colors hover:bg-[#DCF3E5]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === "hi"
                            ? "WhatsApp से भेजें"
                            : "Send via WhatsApp"}
                        </span>
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

import type { FAQItem, Treatment } from "@/lib/types";

export function buildTreatmentIntro(treatment: Treatment) {
  return `${treatment.name} in Leeds is delivered through a consultation-led approach focused on realistic, non-surgical planning. Your treatment route is tailored around your goals, treatment area and timetable.`;
}

export function buildTreatmentBenefits(treatment: Treatment) {
  return [
    `Non-surgical approach for ${treatment.name.toLowerCase()} planning`,
    "Structured in-clinic consultation before sessions",
    "Treatment pathways adjusted to area, goal and timeline",
    "Leeds-based support with clear aftercare guidance"
  ];
}

export function buildAreasTreated() {
  return [
    "Abdomen and waistline",
    "Flanks and lower back",
    "Arms and upper body",
    "Thighs and lower body",
    "Chin, jawline or facial area where suitable"
  ];
}

export function buildTreatmentFAQs(treatment: Treatment): FAQItem[] {
  return [
    {
      question: `What is ${treatment.name} designed to support?`,
      answer:
        "This treatment is used for non-surgical contouring or skin-focused goals depending on the area treated and your consultation outcome."
    },
    {
      question: "How many sessions are typical?",
      answer:
        "Session count is personalised. Many plans are structured as a course with intervals based on treatment area and response."
    },
    {
      question: "When might changes become noticeable?",
      answer:
        "Results are usually progressive and vary by individual. Your clinician will set realistic review points during planning."
    },
    {
      question: "Is there downtime?",
      answer:
        "Downtime varies by treatment type and treatment area. We discuss post-session guidance so you know what to expect."
    },
    {
      question: "Can this be combined with other treatments?",
      answer:
        "Combination plans may be appropriate in some cases, particularly where contour and skin quality goals overlap."
    },
    {
      question: "Do I need a consultation first?",
      answer:
        "Yes. Every booking starts with consultation-led suitability checks and planning at our Leeds clinic."
    },
    {
      question: "Who may not be suitable?",
      answer:
        "Suitability depends on personal health context, treatment history and goals. Any contraindications are reviewed before treatment."
    },
    {
      question: "How do I enquire at the Leeds clinic?",
      answer:
        "You can WhatsApp or call the clinic team to discuss goals, ask questions and arrange a consultation."
    }
  ];
}

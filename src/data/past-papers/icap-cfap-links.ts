import type { Paper } from "../pastPapers";

/*
 * ICAP CFAP papers under Education Scheme 2025 (quarterly from Summer 2026).
 * Full papers and examiners' comments are read on site (src/data/past-papers/text,
 * scripts/extract-icap-cfap.py). Links checked 2026-12-18.
 */

const SYLLABUS = "https://student.icap.org.pk/viewfile/?add=students/scheme2025/cfap/&file=CFAP-Syllabus.pdf";
const EC = (n: number, s: string) => `https://icap.org.pk/view/?add=per/students/exam/cfap/examiner-comments/CFAP-${n}/2026/&file=CFAP-${n}-${s}-2026.pdf`;
const QP = (n: number, s: string) => `https://icap.org.pk/view/?add=per/students/exam/cfap/past-papers/CFAP-${n}/2026/&file=CFAP-${n}-${s}-2026.pdf`;

function paper(n: number, title: string): Paper {
  const code = `CFAP-${n}`;
  return {
    slug: `icap-cfap-${n}`,
    body: "icap",
    level: "CFAP",
    code,
    title,
    scheme: "Education Scheme 2025",
    officialUrl: `https://icap.org.pk/past-papers/cfap/cfap-${n}/`,
    syllabusUrl: SYLLABUS,
    format: "Written exam, held every quarter from Summer 2026; at least two CFAP papers per attempt unless one remains",
    overview: [
      `${code} ${title} has been set three times under Education Scheme 2025: Summer, Autumn and Winter 2026. Read each paper question by question below, with ICAP's examiners' comments under each question where they have been published.`,
      "The official weightage grid for every CFAP paper is in our CFAP syllabus weightage guide (linked under Resources).",
    ],
    areas: [],
    sittings: [],
    notes: ["ICAP publishes examiners' comments a few weeks after each sitting; Winter 2026 comments will be added when they appear."],
    resources: [
      ...["Winter", "Autumn", "Summer"].map((s) => ({ label: `${s} 2026 question paper`, url: QP(n, s) })),
      ...["Autumn", "Summer"].map((s) => ({ label: `${s} 2026 examiners' comments`, url: EC(n, s), note: "Pass rates and common mistakes" })),
      { label: "CFAP syllabus (Spring 2027)", url: SYLLABUS },
      { label: "CFAP syllabus weightage: all six papers (The CA Hub guide)", url: "/blog/icap-cfap-syllabus-weightage-2027" },
    ],
    keywords: [`ICAP ${code} past papers`, `${code} ${title} past papers`, `${code} examiners comments`, `CFAP past papers 2026`],
  };
}

export const icapCfapLinks: Paper[] = [
  paper(1, "Advanced Corporate Reporting"),
  paper(2, "Corporate Laws and Governance"),
  paper(3, "Sustainability Reporting and Assurance"),
  paper(4, "Strategic Business Finance"),
  paper(5, "Tax Practices and Planning"),
  paper(6, "Audit, Assurance and Data"),
];

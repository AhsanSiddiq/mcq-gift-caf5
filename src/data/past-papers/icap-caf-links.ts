import type { Paper, Resource } from "../pastPapers";

/*
 * ICAP CAF papers listed with official links only (Education Scheme 2025).
 * No topical index yet: each paper lists the official question papers and
 * examiners' comments for every sitting so far. Links checked 2026-12-12.
 */

const QP = (code: string) => `https://icap.org.pk/view/?add=per/students/exam/caf/question-papers/${code}/2026/&file=`;
const EC = (code: string) => `https://icap.org.pk/view/?add=per/students/exam/caf/examiner-comments/${code}/2026/&file=`;
const SYLLABUS = "https://student.icap.org.pk/viewfile/?add=students/scheme2025/caf/&file=CAF-Syllabus.pdf";
const SITTINGS = ["Autumn", "Spring"] as const;

function resources(code: string, files: { file: string; label: string }[], slug: string): Resource[] {
  return [
    ...SITTINGS.flatMap((s) => [
      ...files.map((f) => ({ label: `${s} 2026 question paper${f.label}`, url: `${QP(code)}${code}-${f.file}-${s}-2026.pdf` })),
      { label: `${s} 2026 examiners' comments`, url: `${EC(code)}${code}-${s}-2026.pdf`, note: "Pass rates and common mistakes" },
    ]),
    { label: "Suggested answers", url: `https://student.icap.org.pk/education-scheme-2025/suggested-answer/caf/${slug}/`, note: "ICAP student login required" },
    { label: "CAF syllabus", url: SYLLABUS },
  ];
}

function paper(n: number, title: string, files: { file: string; label: string }[], keywords: string[]): Paper {
  const code = `CAF-${n}`;
  const slug = `caf-${n}`;
  return {
    slug: `icap-caf-${n}`,
    body: "icap",
    level: "CAF",
    code,
    title,
    scheme: "Education Scheme 2025",
    officialUrl: `https://icap.org.pk/past-papers/caf/${slug}/`,
    syllabusUrl: SYLLABUS,
    format: "Written exam under the 2025 Education Scheme",
    overview: [
      `ICAP has set ${code} ${title} twice under the 2025 Education Scheme: Spring 2026 and Autumn 2026. Both question papers and both examiners' reports are linked below, straight from ICAP.`,
      "Sit one paper under timed conditions, then read that sitting's examiners' comments before checking the suggested answer. The comments show where most candidates lost marks.",
    ],
    mcqHub: `/caf/${slug}/mcqs`,
    areas: [],
    sittings: [],
    notes: ["A topic-by-sitting index for this paper is in progress. Until then, this page lists every official paper and examiners' report."],
    resources: resources(code, files, slug),
    keywords: [`ICAP ${code} past papers`, `${code} past papers`, `${code} ${title} past papers`, `${code} examiners comments`, ...keywords],
  };
}

export const icapCafLinks: Paper[] = [
  paper(2, "Taxation Principles and Compliance", [{ file: "TPC", label: "" }], ["CAF-2 tax past papers"]),
  paper(3, "Data, Systems and Risks", [{ file: "DSR", label: "" }], ["CAF-3 DSR past papers"]),
  paper(4, "Business Law Dynamics", [
    { file: "BLW", label: " (BLW)" },
    { file: "CLW", label: " (CLW)" },
    { file: "COM", label: " (COM)" },
  ], ["CAF-4 business law past papers"]),
  paper(7, "Business Insights and Analysis", [{ file: "BIA", label: "" }], ["CAF-7 BIA past papers"]),
  paper(8, "Audit and Assurance Essentials", [{ file: "AAE", label: "" }], ["CAF-8 audit past papers"]),
];

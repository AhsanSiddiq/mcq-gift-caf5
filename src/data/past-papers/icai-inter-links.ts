import type { Paper } from "../pastPapers";

/*
 * ICAI CA Intermediate papers (new scheme, May 2024 onwards) listed with their full
 * question papers and suggested answers read on site (src/data/past-papers/text).
 * Paper 4 (Cost and Management Accounting) also has a topical index: icai-inter-cma.ts.
 */

const QP = "https://www.icai.org/post/question-papers-intermediate-course";
const SA = "https://www.icai.org/post/suggested-answer-intermediate";

function paper(n: number, slug: string, title: string, mcq?: string, keywords: string[] = []): Paper {
  const code = `CA Inter Paper ${n}`;
  return {
    slug: `icai-ca-inter-${slug}`,
    body: "icai",
    level: "CA-INTER",
    code,
    title,
    scheme: "New Scheme (May 2024 onwards)",
    officialUrl: QP,
    format: "3 hours · 100 marks · Part I: 30 marks of case-scenario MCQs · Part II: 70 marks of descriptive questions",
    overview: [
      `Every ${code} ${title} paper under the new scheme, from May 2024 to the latest sitting, with ICAI's suggested answers. Open a sitting to read each question, then show its answer.`,
      "Work through the MCQs first and check them against ICAI's answer key, then write out at least one descriptive answer in full before reading the suggested answer.",
    ],
    ...(mcq ? { mcqHub: mcq } : {}),
    areas: [],
    sittings: [],
    resources: [
      { label: "ICAI question papers (all sittings)", url: QP },
      { label: "ICAI suggested answers (all sittings)", url: SA },
      { label: "RTPs and MTPs (BoS Knowledge Portal)", url: "https://boslive.icai.org/education_content_rtp.php" },
    ],
    keywords: [`${code} past papers`, `CA Inter ${title} question paper`, `CA Inter ${title} suggested answers`, `ICAI CA Inter ${title} past papers`, ...keywords],
  };
}

export const icaiInterLinks: Paper[] = [
  paper(1, "aa", "Advanced Accounting", "/ca-inter/ca-inter-aa/mcqs", ["CA Inter accounts question paper"]),
  paper(2, "law", "Corporate and Other Laws", "/ca-inter/ca-inter-law/mcqs", ["CA Inter law question paper"]),
  paper(3, "tax", "Taxation", undefined, ["CA Inter tax question paper", "CA Inter income tax GST question paper"]),
  paper(5, "audit", "Auditing and Ethics", "/ca-inter/ca-inter-audit/mcqs", ["CA Inter audit question paper"]),
  paper(6, "fmsm", "Financial Management and Strategic Management", "/ca-inter/ca-inter-fmsm/mcqs", ["CA Inter FM SM question paper"]),
];

const FQP = "https://www.icai.org/post/question-papers-foundation-course";
const FSA = "https://www.icai.org/post/suggested-answer-foundation-course";

function foundation(n: number, slug: string, title: string, format: string, mcq?: string): Paper {
  const code = `CA Foundation Paper ${n}`;
  return {
    slug: `icai-ca-foundation-${slug}`,
    body: "icai",
    level: "CA-FOUNDATION",
    code,
    title,
    scheme: "New Scheme (June 2024 onwards)",
    officialUrl: FQP,
    format,
    overview: [
      `${code} ${title} papers under the new scheme with ICAI's suggested answers, read question by question on this page.`,
      "Attempt each question on paper first, then open ICAI's answer and mark yourself against it.",
    ],
    ...(mcq ? { mcqHub: mcq } : {}),
    areas: [],
    sittings: [],
    resources: [
      { label: "ICAI Foundation question papers (all sittings)", url: FQP },
      { label: "ICAI Foundation suggested answers (all sittings)", url: FSA },
      { label: "RTPs and MTPs (BoS Knowledge Portal)", url: "https://boslive.icai.org/education_content_rtp.php" },
    ],
    keywords: [`${code} past papers`, `CA Foundation ${title} question paper`, `CA Foundation ${title} suggested answers`, `CA Foundation ${title} previous year papers`],
  };
}

export const icaiFoundationLinks: Paper[] = [
  foundation(1, "accounts", "Accounting", "3 hours · 100 marks · descriptive"),
  foundation(2, "law", "Business Laws", "3 hours · 100 marks · descriptive"),
  foundation(3, "qa", "Quantitative Aptitude", "2 hours · 100 marks · objective (MCQs)", "/ca-foundation/ca-foundation-qa/mcqs"),
  foundation(4, "be", "Business Economics", "2 hours · 100 marks · objective (MCQs)", "/ca-foundation/ca-foundation-be/mcqs"),
];

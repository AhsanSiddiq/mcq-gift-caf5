/**
 * Full text of official past papers and examiners' comments, split by question.
 * ICAP papers are republished with ICAP's permission (arranged by the site owner).
 * Source: scripts/extract-icap-caf.py → src/data/past-papers/text/*.json
 */
import { DOCS } from "./past-papers/text";

export interface PaperDocComment {
  label: string;
  text: string;
}

export interface PaperDoc {
  paper: string;
  /** Sub-paper code when one paper has several (e.g. CAF-4 BLW / CLW / COM) */
  part: string | null;
  sitting: string;
  name: string;
  instructions: string;
  questions: { n: number; label?: string; text: string; comments: PaperDocComment[]; answer?: string }[];
  generalComments: string;
  /** Official pages the text was taken from */
  source?: { paper?: string; answers?: string };
}

export const docSlug = (d: PaperDoc) => `${d.paper}-${d.sitting}${d.part ? `-${d.part.toLowerCase()}` : ""}`;
export const getDoc = (slug: string) => DOCS[slug];
export const allDocs = () => Object.values(DOCS);
const MONTH: Record<string, number> = { january: 1, spring: 3, may: 5, june: 6, summer: 6, september: 9, autumn: 9, november: 11, winter: 12, december: 12 };
const sittingKey = (s: string) => {
  const [m, y] = [s.replace(/-\d{4}$/, ""), Number(s.slice(-4))];
  return y * 100 + (MONTH[m] ?? 0);
};
/** Docs for one paper, newest sitting first, then part. */
export const docsForPaper = (paper: string) =>
  allDocs()
    .filter((d) => d.paper === paper)
    .sort((a, b) => sittingKey(b.sitting) - sittingKey(a.sitting) || (a.part ?? "").localeCompare(b.part ?? ""));
export const readUrl = (d: PaperDoc) => `/past-papers/read/${docSlug(d)}`;

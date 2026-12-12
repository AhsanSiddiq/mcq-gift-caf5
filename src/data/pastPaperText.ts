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
  questions: { n: number; text: string; comments: PaperDocComment[]; answer?: string }[];
  generalComments: string;
}

export const docSlug = (d: PaperDoc) => `${d.paper}-${d.sitting}${d.part ? `-${d.part.toLowerCase()}` : ""}`;
export const getDoc = (slug: string) => DOCS[slug];
export const allDocs = () => Object.values(DOCS);
/** Docs for one paper, newest sitting first, then part. */
export const docsForPaper = (paper: string) =>
  allDocs()
    .filter((d) => d.paper === paper)
    .sort((a, b) => (a.sitting === b.sitting ? (a.part ?? "").localeCompare(b.part ?? "") : a.sitting.startsWith("autumn") ? -1 : 1));
export const readUrl = (d: PaperDoc) => `/past-papers/read/${docSlug(d)}`;

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BODIES, getPaper, paperUrl, PAST_PAPERS_BASE } from "@/data/pastPapers";
import { allDocs, docSlug, docsForPaper, getDoc, readUrl, type PaperDoc } from "@/data/pastPaperText";
import { BASE_URL, Crumbs, H1, JsonLd, breadcrumbLd, card, heading, link, muted } from "../../ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return allDocs().map((d) => ({ doc: docSlug(d) }));
}

type Props = { params: Promise<{ doc: string }> };

function names(d: PaperDoc) {
  const p = getPaper(d.paper)!;
  const code = `${p.code}${d.part ? ` ${d.part}` : ""}`;
  return { p, code, full: `${BODIES[p.body].short} ${code} ${p.title}` };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDoc((await params).doc);
  if (!d) return {};
  const { code, full } = names(d);
  const title = d.source
    ? `${code} ${getPaper(d.paper)!.title} ${d.name} Question Paper with Suggested Answers`
    : `${BODIES[getPaper(d.paper)!.body].short} ${code} ${d.name} Past Paper with Examiner's Comments`;
  const description = d.source
    ? `${full} ${d.name} question paper with ICAI's suggested answers, question by question: MCQs with the answer key and every descriptive question with its answer.`
    : `Read the ${full} ${d.name} question paper online, question by question, with the examiners' comments on each question and the official suggested answers.`;
  const url = `${BASE_URL}${readUrl(d)}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "article" } };
}

// Phones wrap long lines; wider screens keep the paper's column layout (tables) and scroll if needed.
const pre = "whitespace-pre-wrap break-words md:whitespace-pre md:overflow-x-auto text-[13px] sm:text-sm leading-relaxed";
const prose = { fontFamily: "var(--font-inter), system-ui, sans-serif", color: "var(--text-1)" };
const mono = { fontFamily: "var(--font-mono, ui-monospace), ui-monospace, SFMono-Regular, Menlo, monospace", color: "var(--text-1)" };

export default async function ReadPaper({ params }: Props) {
  const d = getDoc((await params).doc);
  if (!d) notFound();
  const { p, code, full } = names(d);
  const body = BODIES[p.body];
  const answersUrl = p.resources?.find((r) => /suggested answer/i.test(r.label))?.url ?? p.sittings.find((s) => s.slug === d.sitting)?.answersUrl;
  const siblings = docsForPaper(d.paper).filter((x) => docSlug(x) !== docSlug(d));

  return (
    <main className="min-h-screen" style={{ background: "var(--bg)" }}>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Past Papers", path: PAST_PAPERS_BASE }, { name: `${body.short} ${p.code}`, path: paperUrl(p) }, { name: d.name, path: readUrl(d) }])} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20">
        <Crumbs items={[{ name: "Home", path: "/" }, { name: "Past Papers", path: PAST_PAPERS_BASE }, { name: `${body.short} ${p.code}`, path: paperUrl(p) }, { name: d.name }]} />
        <header className="mb-8">
          <H1>{full} – {d.name}</H1>
          <p className="text-base" style={{ color: "var(--text-2)" }}>
            {d.questions.length} questions. Attempt each one first, then open the examiners&apos; comments and the answer.
          </p>
        </header>

        {d.instructions && (
          <details className="rounded-xl p-4 mb-6" style={card}>
            <summary className="cursor-pointer font-semibold" style={heading}>Exam details and instructions</summary>
            <pre className={`${pre} mt-3`} style={mono}>{d.instructions}</pre>
          </details>
        )}

        <ol className="space-y-6">
          {d.questions.map((q) => (
            <li key={`${q.n}-${q.label ?? ""}`} id={q.label ? `part-${q.n}` : `q${q.n}`} className="rounded-2xl p-4 sm:p-6" style={card}>
              <h2 className="font-bold text-lg mb-3" style={heading}>{q.label ?? `Question ${q.n}`}</h2>
              <pre className={pre} style={mono}>{q.text.replace(/[\uE000-\uF8FF]/g, "•")}</pre>
              <div className="mt-4 space-y-2">
                {q.comments.length > 0 && (
                  <details className="rounded-lg p-3" style={{ background: "var(--bg-3)", border: "1px solid var(--border)" }}>
                    <summary className="cursor-pointer font-semibold text-sm" style={{ color: "var(--green)" }}>Examiners&apos; comments</summary>
                    {q.comments.map((c) => (
                      <div key={c.label} className="mt-3">
                        {q.comments.length > 1 && <p className="text-xs font-bold mb-1" style={muted}>{c.label}</p>}
                        <pre className="whitespace-pre-wrap break-words text-sm leading-relaxed" style={prose}>{c.text.replace(/^ +/gm, "").replace(/[\uE000-\uF8FF\u25AB]/g, "•")}</pre>
                      </div>
                    ))}
                  </details>
                )}
                {(q.answer || !d.source) && <details className="rounded-lg p-3" style={{ background: "var(--bg-3)", border: "1px solid var(--border)" }}>
                  <summary className="cursor-pointer font-semibold text-sm" style={{ color: "var(--green)" }}>{q.n === 0 ? "Answer key" : "Answer"}</summary>
                  {q.answer ? (
                    <pre className={`${pre} mt-3`} style={mono}>{q.answer}</pre>
                  ) : (
                    <p className="mt-3 text-sm" style={{ color: "var(--text-2)" }}>
                      The suggested answer for this question is being added.{" "}
                      {answersUrl && <>Until then it is on <a href={answersUrl} target="_blank" rel="noopener" style={link}>ICAP&apos;s student portal</a> (CRN login).</>}
                    </p>
                  )}
                </details>}
              </div>
            </li>
          ))}
        </ol>

        {d.generalComments && <section className="mt-10 rounded-2xl p-4 sm:p-6" style={card} aria-labelledby="gc">
          <h2 id="gc" className="font-bold text-lg mb-3" style={heading}>Examiners&apos; report: pass rates and general comments</h2>
          <pre className={pre} style={mono}>{d.generalComments}</pre>
        </section>}

        {siblings.length > 0 && (
          <nav className="mt-10" aria-label="Other papers">
            <h2 className="font-bold text-lg mb-3" style={heading}>More {p.code} papers</h2>
            <ul className="flex flex-wrap gap-2">
              {siblings.map((x) => (
                <li key={docSlug(x)}><Link href={readUrl(x)} className="inline-block rounded-full px-4 py-2 text-sm" style={{ ...card, color: "var(--text-1)", textDecoration: "none" }}>{x.name}{x.part ? ` ${x.part}` : ""}</Link></li>
              ))}
            </ul>
          </nav>
        )}

        <p className="mt-10 text-xs" style={muted}>
          {d.source ? <>Questions and suggested answers © {body.owner}, from its <a href={d.source.answers} target="_blank" rel="noopener" style={link}>published suggested answers</a>.</> : <>Question papers and examiners&apos; comments © {body.owner}, reproduced with permission.</>} Topic analysis and practice material on this site are our own.
        </p>
      </div>
    </main>
  );
}

import { allDocs, readUrl } from "@/data/pastPaperText";
import { INDEXED_QUESTION_PATHS } from "@/data/indexedQuestions";
import type { MetadataRoute } from "next";
import { EXAM_BODIES } from "@/data/regions";
import { allSubjects } from "@/data/subjects";
import { blogs } from "@/data/blogs";
import { getAllQuestionRefs, getChapters, questionSlug } from "@/lib/questionBank";
import { dailyBodies } from "@/lib/daily";
import { standards } from "@/data/standards";
import { TOOLS } from "@/data/tools";
import { papers as pastPapers, paperUrl, sittingUrl, questionUrl } from "@/data/pastPapers";

export const revalidate = 86400;

const BASE_URL = "https://www.thecahub.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages = [
    { url: BASE_URL,                              priority: 1.0,  changeFrequency: "weekly"  as const },
    { url: `${BASE_URL}/practice`,                priority: 0.95, changeFrequency: "weekly"  as const },
    { url: `${BASE_URL}/cv-maker`,                priority: 0.95, changeFrequency: "monthly" as const },
    { url: `${BASE_URL}/daily`,                   priority: 0.9,  changeFrequency: "daily"   as const },
    { url: `${BASE_URL}/exams`,                   priority: 0.9,  changeFrequency: "weekly"  as const },
    { url: `${BASE_URL}/pro`,                     priority: 0.8,  changeFrequency: "monthly" as const },
    { url: `${BASE_URL}/advertise`,               priority: 0.5,  changeFrequency: "monthly" as const },
    { url: `${BASE_URL}/about`,                   priority: 0.7,  changeFrequency: "monthly" as const },
    { url: `${BASE_URL}/contact`,                 priority: 0.6,  changeFrequency: "yearly"  as const },
    { url: `${BASE_URL}/privacy-policy`,          priority: 0.3,  changeFrequency: "yearly"  as const },
    { url: `${BASE_URL}/terms`,                   priority: 0.3,  changeFrequency: "yearly"  as const },
    { url: `${BASE_URL}/refund-policy`,           priority: 0.3,  changeFrequency: "yearly"  as const },
    { url: `${BASE_URL}/editorial-policy`,        priority: 0.4,  changeFrequency: "yearly"  as const },
    { url: `${BASE_URL}/tools/study-planner`,     priority: 0.9,  changeFrequency: "monthly" as const },
    { url: `${BASE_URL}/cv-maker/cover-letter`,   priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${BASE_URL}/cv-maker/interview-prep`, priority: 0.85, changeFrequency: "monthly" as const },
  ];

  // PRC subjects
  const prcSubjects = ["prc-1", "prc-2", "prc-3"];
  // CAF subjects
  const cafSubjects = ["caf-1", "caf-2", "caf-3", "caf-4", "caf-5", "caf-6", "caf-7", "caf-8"];

  const prcPages = prcSubjects.flatMap((sub) => [
    { url: `${BASE_URL}/prc/${sub}`,          priority: 0.85, changeFrequency: "weekly"  as const },
    { url: `${BASE_URL}/prc/${sub}/topical`,  priority: 0.8,  changeFrequency: "weekly"  as const },
  ]);

  const cafPages = cafSubjects.flatMap((sub) => [
    { url: `${BASE_URL}/caf/${sub}`,          priority: 0.85, changeFrequency: "weekly"  as const },
    { url: `${BASE_URL}/caf/${sub}/topical`,  priority: 0.8,  changeFrequency: "weekly"  as const },
  ]);

  // Exam-body landing pages. Waitlist bodies have no question banks yet, so their pages are
  // noindex (see exams/[body]/page.tsx) and stay out of the sitemap.
  const examPages = EXAM_BODIES.filter((b) => b.status === "live").map((b) => ({
    url: `${BASE_URL}/exams/${b.id}`,
    priority: 0.85,
    changeFrequency: "weekly" as const,
  }));

  const bodyDailyPages = dailyBodies()
    .filter((b) => b !== "icap")
    .map((b) => ({ url: `${BASE_URL}/daily/${b}`, priority: 0.8, changeFrequency: "daily" as const }));

  const blogPages = [
    { url: `${BASE_URL}/blog`, priority: 0.7, changeFrequency: "weekly" as const },
    ...blogs.map((b) => ({ url: `${BASE_URL}/blog/${b.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
  ];

  // Crawlable question banks: one index per subject + one page per chapter + one page per question.
  // All question URLs come from a single (paged) query, fetched alongside the chapter lists.
  const liveSubjects = allSubjects.filter((sub) => sub.isAvailable);
  const [chapterLists, questionRefs] = await Promise.all([
    Promise.all(liveSubjects.map((sub) => getChapters(sub.id).catch(() => []))),
    getAllQuestionRefs().catch(() => []),
  ]);

  const chapterBase = new Map<string, string>(); // "subjectId:chapter" -> chapter URL
  const bankPages = liveSubjects.flatMap((sub, i) => {
    const base = `${BASE_URL}/${sub.level.toLowerCase()}/${sub.id}/mcqs`;
    return [
      { url: base, priority: 0.85, changeFrequency: "weekly" as const },
      ...chapterLists[i].map((c) => {
        const url = `${base}/${c.slug}`;
        chapterBase.set(`${sub.id}:${c.chapter}`, url);
        return { url, priority: 0.8, changeFrequency: "weekly" as const };
      }),
    ];
  });

  const questionPages = questionRefs.flatMap((q) => {
    const chapterUrl = chapterBase.get(`${q.subjectId}:${q.chapter}`);
    const url = chapterUrl && `${chapterUrl}/${questionSlug(q.id, q.question)}`;
    return url && INDEXED_QUESTION_PATHS.has(url.slice(BASE_URL.length))
      ? [{ url, priority: 0.6, changeFrequency: "monthly" as const }]
      : [];
  });

  // IFRS & IAS Standards Hub
  const standardsPages = [
    { url: `${BASE_URL}/standards`, priority: 0.85, changeFrequency: "monthly" as const },
    ...standards.map((s) => ({ url: `${BASE_URL}/standards/${s.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ];

  // Free calculators hub + one page per tool
  const toolPages = [
    { url: `${BASE_URL}/tools`, priority: 0.9, changeFrequency: "monthly" as const },
    ...TOOLS.map((t) => ({ url: `${BASE_URL}/tools/${t.slug}`, priority: 0.85, changeFrequency: "monthly" as const })),
  ];

  // Full papers read on site, question by question
  const readPages = allDocs().map((d) => ({ url: `${BASE_URL}${readUrl(d)}`, priority: 0.75, changeFrequency: "monthly" as const }));

  // Past papers hub: hub, one page per paper, per sitting and per question walkthrough
  const pastPaperPages = [
    { url: `${BASE_URL}/past-papers`, priority: 0.9, changeFrequency: "weekly" as const },
    ...pastPapers.flatMap((p) => [
      { url: `${BASE_URL}${paperUrl(p)}`, priority: 0.85, changeFrequency: "monthly" as const },
      ...p.sittings.flatMap((s) => [
        { url: `${BASE_URL}${sittingUrl(p, s)}`, priority: 0.8, changeFrequency: "monthly" as const },
        ...s.questions
          .filter((q) => q.walkthrough)
          .map((q) => ({ url: `${BASE_URL}${questionUrl(p, s, q)}`, priority: 0.7, changeFrequency: "monthly" as const })),
      ]),
    ]),
  ];

  return [...staticPages, ...examPages, ...prcPages, ...cafPages, ...bankPages, ...bodyDailyPages, ...blogPages, ...questionPages, ...standardsPages, ...toolPages, ...pastPaperPages, ...readPages].map((page) => ({
    ...page,
    lastModified: now,
  }));
}

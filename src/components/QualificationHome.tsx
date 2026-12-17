"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Crown, Timer } from "lucide-react";
import { EXAM_BODIES, BODY_COOKIE, COUNTRY_COOKIE, getBody } from "@/data/regions";
import { allSubjects, subjectBody, subjectCode, LEVEL_LABEL, type BodyId } from "@/data/subjects";
import { applyBodyTheme } from "@/lib/bodyTheme";

/**
 * Home-page heroes for non-ICAP visitors. All variants are in the static HTML; CSS shows the
 * one matching <html data-body> (see globals.css), so there's no flash and nothing is cloaked —
 * crawlers (and ICAP visitors) see the original ICAP home.
 */

const LIVE_BODIES: BodyId[] = ["icap", "acca", "icai", "cima", "icaew", "ima"];
const heading = { color: "var(--text-1)", fontFamily: "var(--font-space-grotesk), sans-serif" } as const;
const card = { background: "var(--bg-2)", border: "1px solid var(--border)" } as const;

export function pickBody(id: string, method = "picker") {
  document.cookie = `${BODY_COOKIE}=${encodeURIComponent(id)}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  applyBodyTheme();
  // Which qualifications visitors choose (and from which country) decides what content we build next.
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", "select_qualification", { qualification: id, method });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Qualifications most studied in a country, most common first. Only live banks. */
const COUNTRY_CHOICES: Record<string, BodyId[]> = {
  PK: ["icap", "acca", "cima"],
  IN: ["icai", "acca", "ima"],
  GB: ["acca", "icaew", "cima"],
  IE: ["acca", "icaew", "cima"],
  AE: ["acca", "ima", "icai", "icap"], SA: ["acca", "ima", "icai", "icap"], QA: ["acca", "ima", "icai", "icap"],
  KW: ["acca", "ima", "icai", "icap"], OM: ["acca", "ima", "icai", "icap"], BH: ["acca", "ima", "icai", "icap"],
};
const GLOBAL_CHOICES: BodyId[] = ["acca", "icai", "icap", "icaew"];

/**
 * One-line switcher at the top of every home hero: what is selected, plus one-tap alternatives
 * for the visitor's country, plus an "Other" dropdown with the rest. Always three chips + the dropdown, so swapping labels after the country
 * cookie is read never changes the layout (no shift near ads).
 */
export function QuickSwitch({ current }: { current: BodyId }) {
  const [choices, setChoices] = useState<BodyId[]>(GLOBAL_CHOICES);
  useEffect(() => {
    const hit = document.cookie.split("; ").find((c) => c.startsWith(`${COUNTRY_COOKIE}=`));
    const country = hit ? decodeURIComponent(hit.slice(COUNTRY_COOKIE.length + 1)).toUpperCase() : "";
    const list = COUNTRY_CHOICES[country];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the cookie is only readable on the client
    if (list) setChoices([...list, ...GLOBAL_CHOICES.filter((x) => !list.includes(x))]);
  }, []);
  const b = getBody(current)!;
  const alts = choices.filter((x) => x !== current).slice(0, 3);
  // On phones only two alternatives show, so the third also goes in the dropdown.
  const others = LIVE_BODIES.filter((x) => x !== current && !alts.slice(0, 2).includes(x));
  // No display class here: each chip sets its own (inline-flex, or hidden on phones), so they never conflict.
  const chip = "shrink-0 rounded-full px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold cursor-pointer items-center gap-1 min-h-[32px]";
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span className="shrink-0 rounded-full px-3 py-1.5 text-xs sm:text-sm font-bold text-white" style={{ background: "var(--green)" }}>
          <span aria-hidden>{b.flag}</span> {b.short}
        </span>
        <span className="hidden sm:inline shrink-0 text-xs" style={{ color: "var(--text-3)" }}>Not yours?</span>
        {alts.map((id, i) => {
          const x = getBody(id)!;
          return (
            <button key={id} type="button" onClick={() => pickBody(id, "quick-switch")} className={`${chip} ${i === 2 ? "hidden sm:inline-flex" : "inline-flex"}`}
              style={{ background: "var(--bg-3)", color: "var(--text-1)", border: "1px solid var(--border)" }}>
              <span aria-hidden>{x.flag}</span> {x.short}
            </button>
          );
        })}
        {/* Native select: opens the phone's own picker, never clipped, no layout change. */}
        <select aria-label="Other qualifications" value="" onChange={(e) => e.target.value && pickBody(e.target.value, "quick-switch-other")}
          className={`${chip} inline-flex w-auto max-w-[9rem]`} style={{ background: "transparent", color: "var(--green)", border: "1px solid var(--border)", appearance: "auto" }}>
          <option value="">Other…</option>
          {others.map((id) => {
            const x = getBody(id)!;
            return <option key={id} value={id}>{x.short} – {x.qualification}</option>;
          })}
        </select>
      </div>
    </div>
  );
}

function Picker({ current }: { current?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {LIVE_BODIES.map((id) => {
        const b = getBody(id)!;
        const active = id === current;
        return (
          <button key={id} type="button" onClick={() => pickBody(id)}
            className="rounded-full px-4 py-2 text-sm font-bold cursor-pointer inline-flex items-center gap-1.5"
            style={{ background: active ? "var(--green)" : "var(--bg-3)", color: active ? "#fff" : "var(--text-1)", border: "1px solid var(--border)" }}>
            <span aria-hidden>{b.flag}</span> {b.short}
          </button>
        );
      })}
    </div>
  );
}

function BodyHero({ id }: { id: BodyId }) {
  const b = getBody(id)!;
  const subjects = allSubjects.filter((s) => s.isAvailable && subjectBody(s) === id);
  const levels = Array.from(new Set(subjects.map((s) => s.level)));
  return (
    <section className={`home-for-body home-for-${id} px-6 md:px-16 pt-28 md:pt-36 pb-16`}>
      <div className="max-w-6xl mx-auto">
        <QuickSwitch current={id} />
        <h1 className="font-bold mb-4" style={{ ...heading, fontSize: "clamp(2rem,5.5vw,3.5rem)", lineHeight: 1.1 }}>
          Free {b.short} MCQs and past papers
        </h1>
        <p className="max-w-2xl mb-8 text-base sm:text-lg" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
          {subjects.length} papers of exam-style questions with worked explanations, timed mocks and a daily 10-question challenge. {b.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-12">
          <Link href={`/exams/${id}#practice`} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold text-white"
            style={{ background: "var(--green)", textDecoration: "none" }}>
            Start practising free <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href={`/daily/${id}`} className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold"
            style={{ ...card, color: "var(--text-1)", textDecoration: "none" }}>
            <CalendarDays className="w-4 h-4" /> Today&apos;s daily challenge
          </Link>
        </div>

        {levels.map((level) => (
          <div key={level} className="mb-8">
            <h3 className="font-bold text-lg mb-3" style={heading}>{LEVEL_LABEL[level]}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {subjects.filter((s) => s.level === level).map((s) => (
                <Link key={s.id} href={`/${s.level.toLowerCase()}/${s.id}/mcqs`}
                  className="flex items-center justify-between gap-3 rounded-2xl px-5 py-4" style={{ ...card, textDecoration: "none" }}>
                  <span>
                    <span className="block text-xs font-black uppercase tracking-widest" style={{ color: "var(--green)" }}>{subjectCode(s)}</span>
                    <span className="block font-semibold text-sm" style={{ color: "var(--text-1)" }}>{s.title} MCQs</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" style={{ color: "var(--text-3)" }} />
                </Link>
              ))}
            </div>
          </div>
        ))}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-10 mb-10">
          {[
            { icon: <Timer className="w-5 h-5" />, t: "Timed mock exams", d: "Real exam pacing with auto-submit and a full score breakdown." },
            { icon: <CalendarDays className="w-5 h-5" />, t: "Daily streaks", d: `Ten fresh ${b.short} questions every day — share your score with your study group.` },
            { icon: <Crown className="w-5 h-5" />, t: "Pro when you need it", d: "Unlimited mocks, more AI-tutor explanations, no ads — priced for your country." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl p-5" style={card}>
              <span style={{ color: "var(--green)" }}>{f.icon}</span>
              <p className="font-bold mt-2 mb-1" style={heading}>{f.t}</p>
              <p className="text-sm" style={{ color: "var(--text-2)", lineHeight: 1.6 }}>{f.d}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function PickerHero() {
  const live = EXAM_BODIES.filter((b) => LIVE_BODIES.includes(b.id as BodyId));
  return (
    <section className="home-for-body home-for-other px-6 md:px-16 pt-28 md:pt-36 pb-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ ...heading, color: "var(--green)" }}>The CA Hub</p>
        <h1 className="font-bold mb-4" style={{ ...heading, fontSize: "clamp(2rem,5.5vw,3.5rem)", lineHeight: 1.1 }}>
          Free MCQs and past papers for CA, ACCA and ICAEW students
        </h1>
        <p className="max-w-2xl mb-10 text-base sm:text-lg" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
          Choose your qualification to see its papers, timed mocks and daily questions.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {live.map((b) => (
            <button key={b.id} type="button" onClick={() => pickBody(b.id)}
              className="text-left rounded-2xl p-5 cursor-pointer" style={card}>
              <span className="text-2xl" aria-hidden>{b.flag}</span>
              <p className="font-bold mt-2" style={heading}>{b.short}</p>
              <p className="text-sm" style={{ color: "var(--text-2)", lineHeight: 1.5 }}>{b.qualification}</p>
            </button>
          ))}
        </div>
        <p className="text-sm mt-6" style={{ color: "var(--text-3)" }}>
          Not listed? <Link href="/exams" style={{ color: "var(--green)" }}>See every exam body</Link> and join the waitlist for yours.
        </p>
      </div>
    </section>
  );
}

export default function QualificationHome() {
  return (
    <>
      {(["icap", "acca", "icai", "cima", "icaew", "ima"] as BodyId[]).map((id) => <BodyHero key={id} id={id} />)}
      <PickerHero />
    </>
  );
}

export { Picker as QualificationPicker };

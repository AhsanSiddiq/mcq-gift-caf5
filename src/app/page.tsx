"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { blogs } from "@/data/blogs";
import { icapSubjects } from "@/data/subjects";
import QualificationHome from "@/components/QualificationHome";
import ContinueCard from "@/components/ContinueCard";

/* ── Framer Variants ── */
const fadeUp: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
  show:   { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.9, ease: [0.16,1,0.3,1] } },
};
const stagger: import("framer-motion").Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.11 } },
};
const slideLeft: import("framer-motion").Variants = {
  hidden: { opacity: 0, x: -50 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16,1,0.3,1] } },
};
const slideRight: import("framer-motion").Variants = {
  hidden: { opacity: 0, x: 50 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16,1,0.3,1] } },
};
const scaleIn: import("framer-motion").Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.16,1,0.3,1] } },
};

/* ── Data ── */






/* ── Interactive Hub Ecosystem ── */


/* ── Marquee ── */

/* ── Interactive Journey Dashboard ── */


/* ── Email Capture ── */
function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="capture" className="py-32 px-6 md:px-16" style={{ background:"var(--bg-2)", borderTop:"1px solid var(--border)" }}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={false} whileInView="show" viewport={{ once:true }} variants={scaleIn}>
          <div className="relative p-12 md:p-20 text-center rounded-[2.5rem] overflow-hidden" style={{ background:"var(--bg-3)", border:"1px solid color-mix(in srgb, var(--green) 15%, transparent)" }}>
            {/* Glow */}
            <div className="absolute pointer-events-none" style={{ top:0, left:"50%", transform:"translateX(-50%)", width:384, height:160, borderRadius:"50%", opacity:0.18, background:"radial-gradient(circle, #3DB371, transparent 70%)", filter:"blur(40px)" }} />

            <p className="relative flex items-center justify-center gap-2 mb-5" style={{ fontSize:11, fontWeight:700, letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--green)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif", zIndex:1 }}>
              Coming Soon
            </p>
            <h2 className="font-display font-bold tracking-tight mb-6 relative" style={{ fontSize:"clamp(1.8rem,4vw,3rem)", color:"var(--text-1)", zIndex:1 }}>
              A CFAP study guide, coming soon
            </h2>
            <p className="text-lg leading-relaxed mb-12 max-w-md mx-auto relative" style={{ color:"var(--text-2)", fontFamily:"var(--font-inter), system-ui, sans-serif", zIndex:1 }}>
              I&apos;m writing up how I planned six CFAP papers in one attempt: the timetable, revision method and exam-day approach. Leave your email and I&apos;ll send it when it&apos;s ready.
            </p>

            {status === "success" ? (
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} className="relative flex items-center justify-center gap-3 px-6 py-4 rounded-full mx-auto max-w-xs" style={{ background:"color-mix(in srgb, var(--green) 12%, transparent)", border:"1px solid color-mix(in srgb, var(--green) 30%, transparent)", zIndex:1 }}>
                <CheckCircle2 className="w-5 h-5" style={{ color:"var(--green)" }} />
                <span className="font-semibold text-sm" style={{ color:"var(--green)", fontFamily:"var(--font-inter), sans-serif" }}>You&apos;re on the list. We&apos;ll send it soon.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3 max-w-md mx-auto" style={{ zIndex:1 }}>
                <input
                  type="email" placeholder="your@email.com" required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  className="flex-1 rounded-full px-5 py-4 text-sm focus:outline-none"
                  style={{ background:"var(--bg)", border:`1px solid ${status === "error" ? "#F87171" : "var(--border)"}`, color:"var(--text-1)", fontFamily:"var(--font-inter), system-ui, sans-serif", transition:"border-color 0.3s" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "var(--green)")}
                  onBlur={e => (e.currentTarget.style.borderColor = status === "error" ? "#F87171" : "var(--border)")}
                />
                <button type="submit" disabled={status === "loading"} className="shimmer-btn shrink-0 font-bold rounded-full px-7 py-4 text-white whitespace-nowrap"
                  style={{ fontSize:14, fontFamily:"var(--font-space-grotesk), system-ui, sans-serif", border:"none", cursor:"pointer", boxShadow:"0 4px 20px color-mix(in srgb, var(--green) 30%, transparent)", opacity: status === "loading" ? 0.7 : 1 }}>
                  {status === "loading" ? "Sending..." : "Notify Me →"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="mt-3 text-sm relative" style={{ color:"#F87171", fontFamily:"var(--font-inter), sans-serif", zIndex:1 }}>Something went wrong. Please try again.</p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════ */
export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);


  return (
    <div ref={pageRef} className="relative">


      {/* ══ RETURNING VISITORS ══ */}
      <ContinueCard outerClassName="relative z-10 px-6 md:px-16 pt-24 md:pt-28 -mb-16 md:-mb-20" />

      {/* ══ NON-ICAP HEROES (shown via html[data-body]) ══ */}
      <QualificationHome />

      {/* ══ MCQ PRACTICE ════════════════════════════════ */}
      <section id="practice" className="py-24 md:py-32 px-6 md:px-16 overflow-hidden" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

            {/* LEFT – a real question to try (no fake app mockup) */}
            <div className="order-2 lg:order-1 rounded-2xl p-5 sm:p-7" style={{ background: "var(--bg-2)", border: "1px solid var(--border)" }}>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--green)" }}>Try one now</p>
              <p className="font-semibold mb-4" style={{ color: "var(--text-1)", lineHeight: 1.6 }}>
                A machine costs 120,000, has a residual value of 20,000 and a useful life of 5 years. What is the annual
                depreciation charge on the straight-line basis?
              </p>
              <ol className="space-y-2 mb-4 text-sm" style={{ color: "var(--text-2)" }}>
                {["A) 24,000", "B) 20,000", "C) 28,000", "D) 16,000"].map((o) => (
                  <li key={o} className="rounded-xl px-4 py-3" style={{ background: "var(--bg-3)", border: "1px solid var(--border)" }}>{o}</li>
                ))}
              </ol>
              <details className="rounded-xl px-4 py-3" style={{ border: "1px solid var(--border)" }}>
                <summary className="cursor-pointer font-semibold text-sm" style={{ color: "var(--green)" }}>Show answer</summary>
                <p className="mt-3 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
                  <strong style={{ color: "var(--text-1)" }}>B) 20,000.</strong> Straight-line depreciation spreads the depreciable
                  amount (cost less residual value) evenly: (120,000 − 20,000) ÷ 5 = 20,000 a year. Option A forgets the residual value.
                </p>
              </details>
            </div>

            {/* RIGHT – copy */}
            <motion.div
              initial={false} whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={stagger}
              className="order-1 lg:order-2"
            >
              <motion.p variants={fadeUp} className="flex items-center gap-2 mb-5"
                style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--green)", fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}>
                Free MCQ Practice
              </motion.p>

              <motion.h2 variants={fadeUp} className="font-display font-bold tracking-tight mb-6"
                style={{ fontSize: "clamp(2rem,5vw,3.6rem)", color: "var(--text-1)", lineHeight: 1.08 }}>
                Practise by chapter, then under exam conditions.
              </motion.h2>

              <motion.p variants={fadeUp} className="text-lg leading-relaxed mb-10"
                style={{ color: "var(--text-2)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Every question has a worked explanation. Drill one chapter until it holds, mix chapters in a timed mock, or run the whole bank in one sitting.
              </motion.p>

              <motion.div variants={stagger} className="flex flex-col gap-4 mb-12">
                {[
                  { label: "Topical drills",   body: "Chapter-by-chapter. Master one concept before moving to the next." },
                  { label: "Random mocks",      body: "Mixed questions drawn randomly. Closest thing to the real exam feel." },
                  { label: "Marathon mode",     body: "Every question in one run. Saves progress, auto-resumes where you left off." },
                  { label: "Flag and review",   body: "Bookmark hard questions. Revisit them in one focused session." },
                ].map(f => (
                  <motion.div key={f.label} variants={fadeUp} className="flex items-start gap-4">
                    <div className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black mt-0.5"
                      style={{ background: "color-mix(in srgb, var(--green) 12%, transparent)", color: "var(--green)", border: "1px solid color-mix(in srgb, var(--green) 25%, transparent)" }}>
                      ✓
                    </div>
                    <div>
                      <span className="font-bold text-sm" style={{ color: "var(--text-1)", fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                        {f.label} —{" "}
                      </span>
                      <span className="text-sm" style={{ color: "var(--text-2)", fontFamily: "var(--font-inter), sans-serif" }}>
                        {f.body}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
                <Link href="/practice"
                  className="shimmer-btn inline-flex items-center justify-center gap-2 font-bold rounded-full px-8 py-4 text-white"
                  style={{ fontSize: 14, fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    boxShadow: "0 8px 32px color-mix(in srgb, var(--green) 30%, transparent)", transition: "transform 0.25s ease, box-shadow 0.25s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px color-mix(in srgb, var(--green) 45%, transparent)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 32px color-mix(in srgb, var(--green) 30%, transparent)"; }}
                >
                  Start Practicing Free <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/practice"
                  className="inline-flex items-center justify-center gap-2 font-bold rounded-full px-8 py-4"
                  style={{ fontSize: 14, fontFamily: "var(--font-space-grotesk), system-ui, sans-serif", color: "var(--text-1)", background: "var(--surface)", border: "1px solid var(--border)", transition: "all 0.25s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "color-mix(in srgb, var(--green) 40%, transparent)"; e.currentTarget.style.background = "color-mix(in srgb, var(--green) 5%, transparent)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "var(--surface)"; }}
                >
                  Browse Subjects <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ══ QUESTION BANKS (crawlable internal links) ══ */}
      <section id="question-banks" className="icap-only py-20 px-6 md:px-16" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--green)", fontFamily: "var(--font-space-grotesk), sans-serif" }}>
            Free question banks
          </p>
          <h2 className="font-display font-bold tracking-tight mb-4" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--text-1)" }}>
            ICAP PRC &amp; CAF MCQs with answers
          </h2>
          <p className="mb-10 max-w-2xl" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
            Thousands of chapter-wise MCQs with worked explanations for every PRC and CAF paper. Read them, then test yourself
            in topical drills, timed mocks or today&apos;s <Link href="/daily" style={{ color: "var(--green)" }}>daily challenge</Link>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {icapSubjects.map((s) => (
              <Link key={s.id} href={`/${s.level.toLowerCase()}/${s.id}/mcqs`}
                className="flex items-center justify-between gap-3 rounded-2xl px-5 py-4"
                style={{ background: "var(--bg-2)", border: "1px solid var(--border)", textDecoration: "none" }}>
                <span>
                  <span className="block text-xs font-black uppercase tracking-widest" style={{ color: "var(--green)" }}>{s.id.toUpperCase()}</span>
                  <span className="block font-semibold text-sm" style={{ color: "var(--text-1)" }}>{s.title} MCQs</span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" style={{ color: "var(--text-3)" }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CV MAKER ══════════════════════════════════════ */}
      <section id="cv-maker" className="icap-only py-24 md:py-32 px-6 md:px-16 overflow-hidden" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

            {/* LEFT – copy */}
            <motion.div
              initial={false} whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={stagger}
            >
              <motion.p variants={fadeUp} className="flex items-center gap-2 mb-5"
                style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#60A5FA", fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}>
                Free Tool
              </motion.p>

              <motion.h2 variants={fadeUp} className="font-display font-bold tracking-tight mb-6"
                style={{ fontSize: "clamp(2rem,5vw,3.6rem)", color: "var(--text-1)", lineHeight: 1.08 }}>
                Your ICAP CV.<br />
                <span style={{ color: "#60A5FA" }}>Built for Big 4.</span>
              </motion.h2>

              <motion.p variants={fadeUp} className="text-lg leading-relaxed mb-10"
                style={{ color: "var(--text-2)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Recruiting partners see hundreds of CVs. Most are amateur. This builder produces the exact two-column format firms expect — with every ICAP-specific section already included.
              </motion.p>

              <motion.div variants={stagger} className="flex flex-col gap-4 mb-12">
                {[
                  { icon: "✓", label: "RIGHT format", body: "Two-column ICAP induction layout that Big 4 partners actually expect." },
                  { icon: "✓", label: "Complete sections", body: "Education, HOCs, work experience, courses, skills, and references." },
                  { icon: "✓", label: "Instant PDF", body: "Clean, print-ready CV in one click. No Word, no formatting nightmares." },
                  { icon: "✓", label: "Zero cost", body: "Free forever. No sign-up, no paywall, no watermark." },
                ].map(f => (
                  <motion.div key={f.label} variants={fadeUp} className="flex items-start gap-4">
                    <div className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black mt-0.5"
                      style={{ background: "rgba(96,165,250,0.12)", color: "#60A5FA", border: "1px solid rgba(96,165,250,0.25)" }}>
                      {f.icon}
                    </div>
                    <div>
                      <span className="font-bold text-sm" style={{ color: "var(--text-1)", fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                        {f.label} —{" "}
                      </span>
                      <span className="text-sm" style={{ color: "var(--text-2)", fontFamily: "var(--font-inter), sans-serif" }}>
                        {f.body}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp}>
                <Link href="/cv-maker"
                  className="inline-flex items-center gap-2 font-bold rounded-full px-8 py-4 text-white"
                  style={{ fontSize: 14, background: "#60A5FA", fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                    boxShadow: "0 8px 32px rgba(96,165,250,0.3)", transition: "transform 0.25s ease, box-shadow 0.25s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(96,165,250,0.45)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(96,165,250,0.3)"; }}
                >
                  Build My CV Free <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            {/* RIGHT – animated CV mockup */}
            <motion.div
              initial={false} whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={slideRight}
              className="relative"
            >
              {/* Glow blob */}
              <div className="absolute -inset-10 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(96,165,250,0.10) 0%, transparent 70%)", filter: "blur(30px)" }} />

              {/* CV card mockup */}
              <div className="relative rounded-2xl overflow-hidden"
                style={{ background: "var(--bg-2)", border: "1px solid rgba(96,165,250,0.2)", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>

                {/* Browser chrome bar */}
                <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-3)" }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#f87171" }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#fbbf24" }} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#34d399" }} />
                  <div className="flex-1 mx-3 h-5 rounded-md flex items-center px-3"
                    style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <span style={{ fontSize: 10, color: "var(--text-3)", fontFamily: "var(--font-inter), sans-serif" }}>thecahub.com/cv-maker</span>
                  </div>
                </div>

                {/* Two-column CV preview */}
                <div className="flex gap-0 min-h-[420px]">

                  {/* LEFT sidebar – dark */}
                  <div className="w-[38%] p-5 flex flex-col gap-4"
                    style={{ background: "#0f172a", borderRight: "1px solid rgba(255,255,255,0.04)" }}>
                    {/* Avatar placeholder */}
                    <div className="w-14 h-14 rounded-full mx-auto mb-1"
                      style={{ background: "linear-gradient(135deg, #60A5FA44, #3DB37144)" }} />
                    <div className="text-center mb-2">
                      <div className="h-3 rounded-full w-3/4 mx-auto mb-1.5" style={{ background: "rgba(255,255,255,0.15)" }} />
                      <div className="h-2 rounded-full w-1/2 mx-auto" style={{ background: "rgba(96,165,250,0.4)" }} />
                    </div>
                    {/* Sidebar sections */}
                    {["CONTACT", "EDUCATION", "SKILLS"].map(s => (
                      <div key={s}>
                        <div className="h-1.5 w-10 rounded-full mb-2" style={{ background: "#60A5FA66" }} />
                        <div className="text-[8px] font-black mb-2 tracking-widest" style={{ color: "#60A5FA99" }}>{s}</div>
                        <div className="flex flex-col gap-1">
                          <div className="h-1.5 rounded-full w-full" style={{ background: "rgba(255,255,255,0.07)" }} />
                          <div className="h-1.5 rounded-full w-4/5" style={{ background: "rgba(255,255,255,0.05)" }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* RIGHT main content */}
                  <div className="flex-1 p-5 flex flex-col gap-5" style={{ background: "#0a0a0b" }}>
                    {["WORK EXPERIENCE", "ICAP HOCs", "COURSES & CERTIFICATIONS"].map((section, si) => (
                      <div key={section}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="h-[2px] w-4 rounded-full" style={{ background: "#60A5FA" }} />
                          <div className="text-[7px] font-black tracking-widest" style={{ color: "#60A5FA" }}>{section}</div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {[...Array(si === 0 ? 3 : 2)].map((_, i) => (
                            <div key={i} className="flex flex-col gap-1">
                              <div className="h-2 rounded-full" style={{ width: `${75 - i * 10}%`, background: "rgba(255,255,255,0.1)" }} />
                              <div className="h-1.5 rounded-full w-2/3" style={{ background: "rgba(255,255,255,0.05)" }} />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* "Download PDF" button mockup */}
                    <div className="mt-auto flex justify-end">
                      <div className="px-3 py-1.5 rounded-lg text-[8px] font-black tracking-widest"
                        style={{ background: "rgba(96,165,250,0.15)", border: "1px solid rgba(96,165,250,0.3)", color: "#60A5FA" }}>
                        ⬇ DOWNLOAD PDF
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom badge */}
                <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: "1px solid var(--border)", background: "var(--bg-3)" }}>
                  <span style={{ fontSize: 10, color: "var(--text-3)", fontFamily: "var(--font-inter), sans-serif" }}>
                    ✦ Built for ICAP induction — Free forever
                  </span>
                  <span className="text-xs font-bold" style={{ color: "#60A5FA" }}>Live →</span>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-4 py-2 rounded-2xl"
                style={{ background: "rgba(96,165,250,0.12)", border: "1px solid rgba(96,165,250,0.3)", backdropFilter: "blur(12px)" }}
              >
                <p className="text-xs font-black" style={{ color: "#60A5FA" }}>🎯 Big 4 Ready</p>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══ ABOUT (AHSAN HERO) ══════════════════════════ */}
      <section id="story" className="inverse-section py-32 px-6 md:px-16 overflow-hidden relative" style={{ background:"var(--bg-2)", borderTop:"1px solid var(--border)", transition:"background 0.35s ease, color 0.35s ease" }}>
        <style dangerouslySetInnerHTML={{ __html: `
          [data-theme="light"] .inverse-section {
             --bg: #0A0A0B;
             --bg-2: #111113;
             --bg-3: #1A1A1D;
             --text-1: #F4F4F5;
             --text-2: #A1A1AA;
             --text-3: #52525B;
             --border: rgba(255, 255, 255, 0.08);
             --surface: rgba(255, 255, 255, 0.04);
          }
          [data-theme="dark"] .inverse-section {
             --bg: #FAFAF9;
             --bg-2: #F1F0EE;
             --bg-3: #E8E7E4;
             --text-1: #111113;
             --text-2: #52525B;
             --text-3: #A1A1AA;
             --border: rgba(0, 0, 0, 0.09);
             --surface: rgba(0, 0, 0, 0.03);
          }
        `}} />
        <div className="max-w-6xl mx-auto relative z-10">

          {/* Section label */}
          <motion.div initial={false} whileInView="show" viewport={{ once:true, margin:"-60px" }} variants={stagger} className="text-center mb-16 md:mb-20">
            <motion.p variants={fadeUp} className="flex justify-center items-center gap-2 mb-5" style={{ fontSize:11, fontWeight:700, letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--green)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif" }}>
              About the founder
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold tracking-tight" style={{ fontSize:"clamp(2.4rem,5vw,4.2rem)", color:"var(--text-1)", lineHeight:1.06 }}>
              I&apos;m Muhammad Ahsan Siddiq.
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-base md:text-lg max-w-2xl mx-auto" style={{ color:"var(--text-2)", fontFamily:"var(--font-inter), system-ui, sans-serif" }}>
              I was the first student in ICAP&apos;s 64-year history to pass all six CFAP papers in one attempt, and ICAP awarded a special Gold Medal for it. This site is the material I wish I had while studying.
            </motion.p>
          </motion.div>

          {/* Achievement stat cards */}
          <motion.div initial={false} whileInView="show" viewport={{ once:true, margin:"-40px" }} variants={stagger} className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-16 md:mb-20">
            {[
              { num:"6/6", label:"Historical First",         sub:"First to clear 6 in one go.",      color:"#3DB371" },
              { num:"🥇",  label:"Special Gold",      sub:"ICAP made a medal for it.",    color:"#F5A623" },
              { num:"3",  label:"Concurrent",     sub:"ICAP • ACCA • CFA L1", color:"#60A5FA" },
            ].map((s) => (
              <motion.div
                key={s.label}
                variants={scaleIn}
                className="flex flex-col items-center text-center p-5 md:p-6 rounded-2xl"
                style={{ background:"var(--bg-3)", border:`1px solid ${s.color}22`, transition:"transform 0.3s ease, box-shadow 0.3s ease" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow=`0 12px 40px ${s.color}22`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div className="font-display font-bold mb-1 md:mb-2" style={{ fontSize:"clamp(1.75rem,4vw,2.5rem)", color:s.color, lineHeight:1 }}>{s.num}</div>
                <div className="font-sans font-bold text-xs md:text-sm" style={{ color:"var(--text-1)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif", marginBottom:2 }}>{s.label}</div>
                <div style={{ fontSize:10, color:"var(--text-3)", fontFamily:"var(--font-inter), system-ui, sans-serif" }}>{s.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Main two-column: portrait + story */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center lg:items-start">

            {/* Photo */}
            <motion.div initial={false} whileInView="show" viewport={{ once:true, margin:"-80px" }} variants={slideLeft} className="w-full max-w-[320px] lg:max-w-none lg:w-[40%] shrink-0">
              <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group" style={{ aspectRatio:"4/5" }}>
                <Image src="/MAS.jpeg" alt="Muhammad Ahsan Siddiq" fill className="object-cover object-top transition-transform duration-700 group-hover:scale-105" priority />
                <div className="absolute inset-0" style={{ background:"linear-gradient(to top, var(--bg-2) 0%, transparent 50%)" }} />
                <motion.div
                  initial={{ opacity:0, y:20, scale:0.92 }}
                  whileInView={{ opacity:1, y:0, scale:1 }}
                  viewport={{ once:true }}
                  transition={{ delay:0.4, duration:0.7, ease:[0.16,1,0.3,1] }}
                  className="absolute bottom-5 left-5 right-5 md:bottom-7 md:left-6 md:right-6 p-4 md:p-5 rounded-2xl backdrop-blur-2xl"
                  style={{ background:"rgba(10,10,11,0.75)", border:"1px solid color-mix(in srgb, var(--green) 30%, transparent)" }}
                >
                  <p className="font-display font-bold" style={{ fontSize:20, color:"#F4F4F5", lineHeight:1.2 }}>Historical Record</p>
                  <p style={{ fontSize:12, color:"#A1A1AA", marginTop:4, fontFamily:"var(--font-inter), system-ui, sans-serif" }}>1st student in ICAP&apos;s 64-year history</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Story copy */}
            <motion.div initial={false} whileInView="show" viewport={{ once:true, margin:"-80px" }} variants={stagger} className="w-full lg:w-[60%] pt-2 lg:pt-4">

              <motion.div variants={fadeUp} className="mb-8 md:mb-10 text-center lg:text-left">
                <p className="font-display font-bold" style={{ fontSize:"clamp(1.4rem,3vw,2rem)", color:"var(--text-1)", lineHeight:1.3 }}>
                  I sat all six CFAP papers in one session while also studying ACCA and CFA Level I. It worked because of planning and a lot of question practice, and that is what this site is built around.
                </p>
              </motion.div>

              <motion.div variants={stagger} className="grid sm:grid-cols-1 gap-4 md:gap-5">
                {[
                  { label:"Why this site", text:"Good students fail CA papers because of bad advice and too little practice. Everything here is free to practise and written by someone who has sat these exams." },
                ].map((item) => (
                  <motion.div key={item.label} variants={fadeUp} className="p-5 md:p-6 rounded-2xl" style={{ background:"var(--surface)", border:"1px solid var(--border)" }}>
                    <p style={{ fontSize:11, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", color:"var(--green)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif", marginBottom:8 }}>{item.label}</p>
                    <p className="text-sm md:text-base leading-relaxed" style={{ color:"var(--text-2)", fontFamily:"var(--font-inter), system-ui, sans-serif" }}>{item.text}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-3 mt-8 md:mt-10">
                {["🥇 ICAP Gold Medal","✅ ACCA Member","📈 CFA Level I","💡 Educator"].map(c => (
                  <span key={c} className="rounded-full px-4 py-2 text-xs md:text-sm font-semibold" style={{ background:"var(--surface)", border:"1px solid var(--border)", color:"var(--text-1)", fontFamily:"var(--font-inter), system-ui, sans-serif" }}>
                    {c}
                  </span>
                ))}
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══ BLOGS ════════════════════════════════════════ */}
      <section id="articles" className="py-32 px-6 md:px-16" style={{ borderTop:"1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto">

          <motion.div initial={false} whileInView="show" viewport={{ once:true }} variants={stagger}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <motion.p variants={fadeUp} className="flex items-center gap-2 mb-5" style={{ fontSize:11, fontWeight:700, letterSpacing:"0.2em", textTransform:"uppercase", color:"var(--green)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif" }}>
                Blogs
              </motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-bold tracking-tight" style={{ fontSize:"clamp(2rem,5vw,3.8rem)", color:"var(--text-1)" }}>
                Articles
              </motion.h2>
            </div>
            <motion.div variants={fadeUp}>
              <Link href="/blog" className="inline-flex items-center gap-2 font-semibold rounded-full px-6 py-3 shrink-0"
                style={{ fontSize:14, color:"var(--text-1)", background:"var(--surface)", border:"1px solid var(--border)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif" }}>
                All Blogs →
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((a, i) => (
              <motion.div key={a.title} initial={false} whileInView="show" viewport={{ once:true, margin:"-40px" }} variants={fadeUp} transition={{ delay: i*0.1 }}>
                <Link href={`/blog/${a.slug}`} className="block h-full p-8 rounded-2xl group/card"
                  style={{ background:"var(--bg-2)", border:"1px solid var(--border)", textDecoration:"none", display:"flex", flexDirection:"column", transition:"transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease" }}
                  onMouseEnter={e => { e.currentTarget.style.transform="translateY(-5px)"; e.currentTarget.style.borderColor="color-mix(in srgb, var(--green) 25%, transparent)"; e.currentTarget.style.boxShadow="0 16px 50px rgba(0,0,0,0.2)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.boxShadow="none"; }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="rounded-full px-3 py-1" style={{ fontSize:10, fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase", background:"color-mix(in srgb, var(--green) 10%, transparent)", color:"var(--green)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif" }}>
                      {a.tag}
                    </span>
                    <span style={{ fontSize:11, color:"var(--text-3)", fontFamily:"var(--font-inter), system-ui, sans-serif" }}>{a.readTime}</span>
                  </div>
                  <h3 className="font-sans font-bold text-lg leading-snug mb-4 flex-1" style={{ color:"var(--text-1)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif", transition:"color 0.3s" }}>
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-8" style={{ color:"var(--text-2)", fontFamily:"var(--font-inter), system-ui, sans-serif" }}>{a.excerpt}</p>
                  <div className="flex items-center gap-2 font-semibold text-sm" style={{ color:"var(--green)", fontFamily:"var(--font-space-grotesk), system-ui, sans-serif" }}>
                    Read <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ YOUTUBE ════════════════════════════════════════ */}
      <section id="youtube" className="py-24 px-6 md:px-16" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div initial={false} whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mb-12 text-center">
            <p className="flex items-center justify-center gap-2 mb-4" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--green)", fontFamily: "var(--font-space-grotesk), sans-serif" }}>
              On YouTube
            </p>
            <h2 className="font-display font-bold mb-4" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--text-1)" }}>
              Videos
            </h2>
            <p className="max-w-lg mx-auto text-base" style={{ color: "var(--text-2)", fontFamily: "var(--font-inter), sans-serif" }}>
              Exam breakdowns, study plans and career advice for CA students.
            </p>
          </motion.div>

          <motion.div initial={false} whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {[
              { id: "hzkd6RutgyI", title: "CAF Group A in 1 Attempt | The Complete Roadmap" },
              { id: "oR2VUTb-nag", title: "6 CFAP Papers in 6 Months | The Complete Strategy" },
              { id: "QJERn3hr974", title: "CAF Group B in 1 Attempt | Part 1 | Complete Strategy" },
            ].map((v) => (
              <motion.div key={v.id} variants={fadeUp} className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)", background: "var(--bg-2)" }}>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                    style={{ border: "none" }}
                  />
                </div>
                <div className="p-4">
                  <p className="font-semibold text-sm leading-snug" style={{ color: "var(--text-1)", fontFamily: "var(--font-inter), sans-serif" }}>{v.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <a href="https://www.youtube.com/@AhsanSiddiq" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-bold rounded-full px-7 py-3 text-sm"
              style={{ background: "#FF0000", color: "#fff", fontFamily: "var(--font-space-grotesk), sans-serif", boxShadow: "0 4px 20px rgba(255,0,0,0.25)", textDecoration: "none" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>

      {/* ══ WHATSAPP COMMUNITY ════════════════════════════ */}
      <section id="community" className="py-24 px-6 md:px-16" style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <motion.div initial={false} whileInView="show" viewport={{ once: true }} variants={scaleIn}>
            <div className="relative p-10 md:p-16 text-center rounded-[2.5rem] overflow-hidden" style={{ background: "var(--bg-3)", border: "1px solid rgba(37,211,102,0.15)" }}>
              <div className="absolute pointer-events-none" style={{ top: 0, left: "50%", transform: "translateX(-50%)", width: 320, height: 140, borderRadius: "50%", opacity: 0.15, background: "radial-gradient(circle, #25D366, transparent 70%)", filter: "blur(40px)" }} />
              <p className="relative flex items-center justify-center gap-2 mb-5" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#25D366", fontFamily: "var(--font-space-grotesk), sans-serif", zIndex: 1 }}>
                Community
              </p>
              <h2 className="font-display font-bold mb-4 relative" style={{ fontSize: "clamp(1.6rem,3.5vw,2.5rem)", color: "var(--text-1)", zIndex: 1 }}>
                Join the WhatsApp Community
              </h2>
              <p className="text-base leading-relaxed mb-10 max-w-md mx-auto relative" style={{ color: "var(--text-2)", fontFamily: "var(--font-inter), sans-serif", zIndex: 1 }}>
                CA students helping CA students. Ask questions, share notes, stay accountable. Free to join.
              </p>
              <a href="https://chat.whatsapp.com/IFrgdQZb3z4HfFVwPfITp9" target="_blank" rel="noopener noreferrer"
                className="relative inline-flex items-center gap-3 font-bold rounded-full px-8 py-4 text-white text-sm"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", fontFamily: "var(--font-space-grotesk), sans-serif", boxShadow: "0 4px 24px rgba(37,211,102,0.35)", textDecoration: "none", zIndex: 1 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join the Community
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ EMAIL CAPTURE ════════════════════════════════ */}
      <EmailCapture />



    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

/**
 * Height (px, plus a gap) of an AdSense bottom anchor ad currently on screen, or 0.
 * Used to lift fixed bottom controls above the anchor so the ad never sits under a
 * student's thumb (avoids accidental clicks).
 */
export function useBottomAnchorOffset(gap = 12): number {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const measure = () => {
      let h = 0;
      document.querySelectorAll<HTMLElement>("ins.adsbygoogle[data-anchor-status]").forEach((el) => {
        if (el.getAttribute("data-anchor-status") !== "displayed") return;
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.bottom >= window.innerHeight - 2) h = Math.max(h, window.innerHeight - r.top);
      });
      setOffset(h > 0 ? Math.round(h + gap) : 0);
    };
    let raf = 0;
    const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; measure(); }); };
    measure();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-anchor-status"] });
    const poll = window.setInterval(measure, 2000); // anchor collapse/expand only changes inline styles
    window.addEventListener("resize", schedule);
    return () => { mo.disconnect(); cancelAnimationFrame(raf); clearInterval(poll); window.removeEventListener("resize", schedule); };
  }, [gap]);
  return offset;
}

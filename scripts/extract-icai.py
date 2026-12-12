#!/usr/bin/env python3
"""Download ICAI CA Inter / Foundation suggested answers (which restate each question) and split them by question.

Writes src/data/past-papers/text/icai-ca-<course>-<paper>-<sitting>.json.
Usage: python3 scripts/extract-icai.py <inter|foundation> <workdir>
"""
import html, json, os, re, subprocess, sys, urllib.request

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "data", "past-papers", "text")
UA = {"User-Agent": "Mozilla/5.0"}
COURSES = {
    "inter": {"qp": "https://www.icai.org/post/question-papers-intermediate-course",
              "sa": "https://www.icai.org/post/suggested-answer-intermediate", "tag": "inter",
              "slug": {1: "aa", 2: "law", 3: "tax", 4: "cma", 5: "audit", 6: "fmsm"}},
    "foundation": {"qp": "https://www.icai.org/post/question-papers-foundation-course",
                   "sa": "https://www.icai.org/post/suggested-answer-foundation-course", "tag": "fnd",
                   "slug": {1: "accounts", 2: "law", 3: "qa", 4: "be"}},
}
MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December"


def get(url, path=None):
    if path and os.path.exists(path):
        return open(path, "rb").read()
    data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
    if path:
        open(path, "wb").write(data)
    return data


def pdftext(url, path):
    get(url, path)
    return subprocess.run(["pdftotext", "-layout", path, "-"], capture_output=True, text=True, check=True).stdout


def links(page):
    """[(heading, pdf_url, link_text)] in page order, under the most recent 'Month YYYY' heading."""
    t = html.unescape(page.decode("utf-8", "ignore"))
    t = re.sub(r'<a[^>]+href="(https://resource\.cdn\.icai\.org/[^"]+\.pdf)"[^>]*>(.*?)</a>',
               lambda m: f" [[{m.group(1)}|{re.sub(r'<[^>]+>', '', m.group(2)).strip()}]] ", t, flags=re.S)
    t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", t))
    out, head = [], None
    for m in re.finditer(rf"(?:({MONTHS}),? (\d{{4}})( - Hindi)?)|\[\[([^|]+)\|([^\]]*)\]\]", t):
        if m.group(1):
            head = None if m.group(3) else f"{m.group(1)} {m.group(2)}"
        elif head:
            out.append((head, m.group(4), m.group(5)))
    return out


def clean(t):
    lines = [l.rstrip() for l in t.replace("\f", "\n").split("\n")]
    lines = [l for l in lines if not re.fullmatch(r"\s*(\d{1,3}|© The Institute of Chartered Accountants of India|PAPER\s*-\s*\d+.*)\s*", l)]
    out = re.sub(r"\n{3,}", "\n\n", "\n".join(lines))
    ls = out.split("\n")
    pad = min((len(l) - len(l.lstrip()) for l in ls if l.strip()), default=0)
    return "\n".join(l[pad:] for l in ls).strip()


def split_part2(t):
    """Return (part1, {n: text}) splitting at PART-II and then at sequential top-level question numbers."""
    m = re.search(r"PART\s*[-–]?\s*II\b", t)
    if not m:
        return t, {}
    p1, p2 = t[: m.start()], t[m.start():]
    qs, want, starts = {}, 1, []
    for q in re.finditer(r"^ {0,4}(\d{1,2})\.\s", p2, re.M):
        if int(q.group(1)) == want:
            starts.append((want, q.start()))
            want += 1
    for i, (n, s) in enumerate(starts):
        e = starts[i + 1][1] if i + 1 < len(starts) else len(p2)
        qs[n] = p2[s:e]
    return p1, qs


def main(course, work):
    cfg = COURSES[course]
    SLUG = cfg["slug"]
    work = os.path.join(work, course)
    os.makedirs(work, exist_ok=True)
    qp = links(get(cfg["qp"]))
    idx = html.unescape(get(cfg["sa"]).decode("utf-8", "ignore"))
    sa_pages = {f"{m.group(2)} {m.group(3)}": m.group(1) for m in re.finditer(
        rf'href="(https://www\.icai\.org/post/sugg-ans-{cfg["tag"]}-[a-z]+\d{{4}})"[^>]*>\s*({MONTHS}),?\s*(\d{{4}})\s*<', idx)}
    for sitting, url, label in qp:
        n = re.match(r"Paper[-\s]*(\d)", label)
        if not n:
            continue
        n = int(n.group(1))
        slug = sitting.lower().replace(" ", "-")
        if sitting not in sa_pages:
            print("no answers page:", sitting)
            continue
        sa = None
        for _, aurl, alabel in links(get(sa_pages[sitting], f"{work}/sa-{slug}.html")):
            if re.match(rf"Paper[-\s]*{n}\b", alabel):
                sa = pdftext(aurl, f"{work}/sa-{slug}-p{n}.pdf")
                break
        if not sa or len(sa) < 2000:
            print("no answer text:", slug, n)
            continue
        # ICAI's question papers are scans; its suggested answers restate every question, so use those.
        m2 = re.search(r"Part\s*[-–]?\s*II\b|PART\s*[-–]?\s*II\b", sa)
        p1, p2 = (sa[: m2.start()], sa[m2.start():]) if m2 else (sa, "")
        k = re.search(r"Answer Key", p1)
        if not m2 and not k and len(re.findall(r"^\s*Question\s+\d+\s*$", sa, re.M)) >= 4:
            p1, p2 = "", sa  # fully descriptive paper (Foundation Papers 1-2)
        mcq, key = (p1[: k.start()], p1[k.start():]) if k else (p1, "")
        questions = []
        if mcq.strip():
            questions.append({"n": 0, "label": "Part I – Multiple choice questions" if (key or p2.strip()) else "Questions with ICAI's suggested answers", "text": clean(mcq), "comments": [], **({"answer": clean(key)} if key else {})})
        heads = list(re.finditer(r"^\s*Question\s+(\d+)\s*$", p2, re.M))
        if len(heads) >= 4:
            # one card per question; the first "Answer" line splits question from answer
            intro = clean(p2[: heads[0].start()])
            for i, h in enumerate(heads):
                block = p2[h.end(): heads[i + 1].start() if i + 1 < len(heads) else len(p2)]
                a = re.search(r"^\s*Answer\s*$", block, re.M)
                q, ans = (block[: a.start()], block[a.end():]) if a else (block, "")
                questions.append({"n": int(h.group(1)), "text": (intro + "\n\n" if i == 0 and intro else "") + clean(q),
                                  "comments": [], **({"answer": clean(ans)} if ans.strip() else {})})
        elif p2.strip():
            questions.append({"n": 1, "label": "Part II – Descriptive questions with ICAI's suggested answers", "text": clean(p2), "comments": []})
        doc = {"paper": f"icai-ca-{course}-{SLUG[n]}", "part": None, "sitting": slug, "name": sitting,
               "instructions": "", "questions": questions, "generalComments": "",
               "source": {"paper": url, "answers": sa_pages[sitting]}}
        name = f"icai-ca-{course}-{SLUG[n]}-{slug}"
        json.dump(doc, open(os.path.join(OUT, name + ".json"), "w"), ensure_ascii=False, indent=1)
        print(name, "mcq" if mcq.strip() else "-", "key" if key else "-", "part2" if p2.strip() else "-")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

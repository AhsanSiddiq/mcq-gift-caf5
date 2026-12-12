#!/usr/bin/env python3
"""Download ICAP CAF question papers + examiners' comments (2025 scheme) and split them by question.

Writes src/data/past-papers/text/<doc>.json. Republished with ICAP's permission (see pastPapers.ts).
Usage: python3 scripts/extract-icap-caf.py <workdir>
"""
import json, os, re, subprocess, sys, urllib.request

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "data", "past-papers", "text")
QP = "https://icap.org.pk/view/?add=per/students/exam/caf/question-papers/CAF-{n}/2026/&file={f}"
EC = "https://icap.org.pk/view/?add=per/students/exam/caf/examiner-comments/CAF-{n}/2026/&file=CAF-{n}-{s}-2026.pdf"
PAPERS = {1: ["FAR"], 2: ["TPC"], 3: ["DSR"], 4: ["BLW", "CLW", "COM"], 5: ["MA"], 6: ["CR"], 7: ["BIA"], 8: ["AAE"]}


def text(url, path):
    if not os.path.exists(path):
        urllib.request.urlretrieve(url, path)
    return subprocess.run(["pdftotext", "-layout", path, "-"], capture_output=True, text=True, check=True).stdout


def clean(t):
    lines = [l.rstrip() for l in t.replace("\f", "\n").split("\n")]
    # drop running headers/footers: "Spring 2026   Management Accounting   Page 3 of 7", page numbers, "(THE END)"
    lines = [l for l in lines if not re.search(r"Page \d+ of \d+\s*$", l) and not re.fullmatch(r"\s*\d{1,2}\s*", l)]
    out = "\n".join(lines)
    out = re.sub(r"\n{3,}", "\n\n", out)
    # dedent common left margin
    ls = out.split("\n")
    pad = min((len(l) - len(l.lstrip()) for l in ls if l.strip()), default=0)
    return "\n".join(l[pad:] for l in ls).strip()


def split(t, pat):
    parts = re.split(pat, t, flags=re.M)
    head, rest = parts[0], parts[1:]
    return head, [(rest[i], rest[i + 1]) for i in range(0, len(rest), 2)]


def main(work):
    os.makedirs(work, exist_ok=True)
    for n, codes in PAPERS.items():
        for s in ["Spring", "Autumn"]:
            ec_raw = text(EC.format(n=n, s=s), f"{work}/ec-{n}-{s}.pdf")
            ec_head, ec_parts = split(ec_raw, r"^\s*(Question\s+\d+[^\n]*)\n")
            comments = {}
            for label, body in ec_parts:
                q = int(re.search(r"\d+", label).group())
                comments.setdefault(q, []).append({"label": label.strip(), "text": clean(body)})
            rates = re.search(r"Question-wise.*?\n(.*?)\n(.*?)\n", ec_head, re.S)
            for code in codes:
                f = f"CAF-{n}-{code}-{s}-2026.pdf"
                qp = text(QP.format(n=n, f=f), f"{work}/{f}")
                head, parts = split(qp, r"^\s*(?:QUESTION|Question)\s+(\d+)\s*$")
                qs = [{"n": int(k), "text": clean(v)} for k, v in parts]
                multi = len(codes) > 1
                doc = {
                    "paper": f"icap-caf-{n}",
                    "part": code if multi else None,
                    "sitting": f"{s.lower()}-2026",
                    "name": f"{s} 2026",
                    "instructions": clean(head),
                    "questions": [
                        {**q, "comments": [] if multi else comments.get(q["n"], [])} for q in qs
                    ],
                    # multi-part papers (CAF-4) share one report: show it whole
                    "generalComments": clean(ec_raw if multi else ec_head),
                }
                name = f"icap-caf-{n}-{s.lower()}-2026" + (f"-{code.lower()}" if multi else "")
                with open(os.path.join(OUT, name + ".json"), "w") as fh:
                    json.dump(doc, fh, ensure_ascii=False, indent=1)
                print(name, len(qs), "questions,", sum(1 for q in doc["questions"] if q["comments"]), "with comments")


if __name__ == "__main__":
    main(sys.argv[1])

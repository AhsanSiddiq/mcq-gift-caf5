#!/usr/bin/env python3
"""Download ICAP CFAP question papers + examiners' comments (Scheme 2025, 2026 sittings) and split them by question.

Reuses the splitting logic of extract-icap-caf.py. Writes src/data/past-papers/text/icap-cfap-<n>-<sitting>-2026.json.
Usage: python3 scripts/extract-icap-cfap.py <workdir>
"""
import importlib.util, json, os, re, sys, urllib.error

HERE = os.path.dirname(__file__)
spec = importlib.util.spec_from_file_location("caf", os.path.join(HERE, "extract-icap-caf.py"))
caf = importlib.util.module_from_spec(spec); spec.loader.exec_module(caf)

QP = "https://icap.org.pk/view/?add=per/students/exam/cfap/past-papers/CFAP-{n}/2026/&file=CFAP-{n}-{s}-2026.pdf"
EC = "https://icap.org.pk/view/?add=per/students/exam/cfap/examiner-comments/CFAP-{n}/2026/&file=CFAP-{n}-{s}-2026.pdf"


def maybe_text(url, path):
    try:
        t = caf.text(url, path)
    except (urllib.error.HTTPError, OSError):
        return ""
    return t if "%PDF" not in t[:10] and len(t) > 500 else t


def main(work):
    os.makedirs(work, exist_ok=True)
    for n in range(1, 7):
        for s in ["Summer", "Autumn", "Winter"]:
            qp = caf.text(QP.format(n=n, s=s), f"{work}/cfap{n}-{s}.pdf")
            ec_raw = ""
            p = f"{work}/cfap{n}-{s}-ec.pdf"
            try:
                ec_raw = caf.text(EC.format(n=n, s=s), p)
            except Exception:
                if os.path.exists(p): os.remove(p)
            head, parts = caf.split(qp, r"^\s*(?:QUESTION|Question)\s+(\d+)\s*$")
            comments, ec_head = {}, ""
            if ec_raw:
                ec_head, ec_parts = caf.split(ec_raw, r"^\s*(Question\s+\d+[^\n]*)\n")
                for label, body in ec_parts:
                    q = int(re.search(r"\d+", label).group())
                    comments.setdefault(q, []).append({"label": label.strip(), "text": caf.clean(body)})
            qs = [{"n": int(k), "text": caf.clean(v), "comments": comments.get(int(k), [])} for k, v in parts]
            doc = {"paper": f"icap-cfap-{n}", "part": None, "sitting": f"{s.lower()}-2026", "name": f"{s} 2026",
                   "instructions": caf.clean(head), "questions": qs, "generalComments": caf.clean(ec_head) if ec_raw else ""}
            name = f"icap-cfap-{n}-{s.lower()}-2026"
            json.dump(doc, open(os.path.join(caf.OUT, name + ".json"), "w"), ensure_ascii=False, indent=1)
            print(name, len(qs), "questions,", sum(1 for q in qs if q["comments"]), "with comments")


if __name__ == "__main__":
    main(sys.argv[1])

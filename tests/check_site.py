"""Static checks for index.html. Stdlib only. Run: python3 tests/check_site.py"""
import html
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

EXPECTED_SECTIONS = ["about", "experience", "skills", "projects", "education", "certifications"]
REQUIRED_HREFS = [
    "#main",
    "mailto:devkumar6575@gmail.com",
    "https://github.com/itsdevbuilds",
    "https://www.linkedin.com/in/dev-kumar-70a41a19b",
    "Dev_Kumar_Resume.pdf",
    "https://github.com/itsdevbuilds/ChessBlunderAI", "https://chess-blunder-ai.vercel.app/",
    "https://github.com/itsdevbuilds/LifeGrid", "https://life-grid-eight.vercel.app",
    "https://github.com/itsdevbuilds/Salvo", "https://salvo-beige.vercel.app/",
    "https://github.com/itsdevbuilds/wordtyping", "https://wordtyping.vercel.app/",
    "https://github.com/itsdevbuilds/Reactris", "https://reactris-khaki.vercel.app",
]
REQUIRED_TEXT = [
    "Software Development Engineer II", "Software Development Engineer I", "Software Engineering Intern",
    "Delhi, India", "Open to opportunities", "devkumar6575@gmail.com",
    "Wadhwani AI", "Saviynt Technology",
    "01/2026 – Present", "01/2023 – 12/2025", "02/2022 – 05/2022", "2018 – 2022",
    "100K+ users", "1.8M+ records", "IGA100 and IGA200",
    "four years of building production backends",
    "Jaypee University of Information Technology", "GPA 8.43",
    "GATE 2022", "All India Rank 9198",
    "ChessBlunderAI", "LifeGrid", "Salvo", "wordtyping", "Reactris",
]
VOID = {"meta", "link", "br", "img", "hr", "input"}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []        # open elements: (tag, attrs dict, index)
        self.elements = []     # every element: dict(tag, attrs, ancestors, text)
        self.text = []
        self.section_ids = []
        self.section_first = {}  # id -> first child tag
        self.in_body = False
        self.first_a_in_body = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        # first child element of a section
        if self.stack and self.stack[-1]["tag"] == "section" and "first" not in self.stack[-1]:
            self.stack[-1]["first"] = tag
            self.section_first[self.stack[-1]["attrs"].get("id")] = tag
        el = {"tag": tag, "attrs": a, "text": [], "anc": list(self.stack)}
        self.elements.append(el)
        if tag == "section" and a.get("id"):
            self.section_ids.append(a["id"])
        if tag == "body":
            self.in_body = True
        if tag == "a" and self.in_body and self.first_a_in_body is None:
            self.first_a_in_body = a
        if tag not in VOID:
            self.stack.append(el)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]["tag"] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        self.text.append(data)
        for el in self.stack:
            el["text"].append(data)


def norm(s):
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def inside(el, tag=None, id_=None):
    return any((tag is None or p["tag"] == tag) and (id_ is None or p["attrs"].get("id") == id_)
               for p in el["anc"])


def main():
    fails, n = [], [0]

    def check(cond, msg):
        n[0] += 1
        if not cond:
            fails.append(msg)

    index = ROOT / "index.html"
    raw = index.read_text(encoding="utf-8") if index.exists() else ""
    check(index.exists(), "index.html missing")
    p = Page()
    p.feed(raw)
    els = p.elements
    by = lambda t: [e for e in els if e["tag"] == t]
    page_text = norm(" ".join(p.text))

    html_el = (by("html") or [{"attrs": {}}])[0]
    check(html_el["attrs"].get("lang") == "en", 'html lang must be "en"')
    h1 = by("h1")
    check(len(h1) == 1 and norm("".join(h1[0]["text"])) == "Dev Kumar", 'need exactly one <h1> with text "Dev Kumar"')
    title = by("title")
    check(bool(title) and norm("".join(title[0]["text"])) == "Dev Kumar · Software Engineer",
          '<title> must be "Dev Kumar · Software Engineer"')
    for key, val in (("name", "description"), ("property", "og:title"), ("property", "og:description")):
        check(any(m["attrs"].get(key) == val and m["attrs"].get("content", "").strip() for m in by("meta")),
              f"<meta {key}={val!r}> missing or empty")
    check(bool(by("header")), "no <header>")
    check(any(m["attrs"].get("id") == "main" for m in by("main")), '<main id="main"> missing')
    check(not by("script"), "no <script> tag allowed")
    check(p.section_ids == EXPECTED_SECTIONS, f"section ids {p.section_ids} != {EXPECTED_SECTIONS}")
    for sid in EXPECTED_SECTIONS:
        check(p.section_first.get(sid) == "h2", f"section #{sid} must start with <h2>")
    fa = p.first_a_in_body or {}
    check("skip-link" in fa.get("class", "").split() and fa.get("href") == "#main",
          "first <a> in body must be .skip-link href=#main")

    anchors = by("a")
    hrefs = {a["attrs"].get("href") for a in anchors}
    for h in REQUIRED_HREFS:
        check(h in hrefs, f"missing link href {h}")
    for a in anchors:
        at = a["attrs"]
        if at.get("href") == "Dev_Kumar_Resume.pdf":
            check("download" in at, "resume link needs download attribute")
        if at.get("target") == "_blank":
            check("noopener" in at.get("rel", ""), f"target=_blank without noopener: {at.get('href')}")

    for e in els:
        for k in ("href", "src"):
            v = e["attrs"].get(k)
            if v is None:
                continue
            check(not v.startswith("/"), f"root-relative {k}: {v}")
            if not re.match(r"(https?:|mailto:|data:|#)", v) and not v.startswith("/"):
                check((ROOT / v).exists(), f"{k} points at missing file: {v}")

    for t in REQUIRED_TEXT:
        check(t in page_text, f"missing text: {t}")
    check(not re.search(r"\+91|(?<!\d)[6-9]\d{4}[\s-]?\d{5}(?!\d)", raw), "phone number must not appear")

    def lis(sid):
        return [e for e in by("li") if inside(e, id_=sid)]

    check(len(lis("experience")) == 11, f"experience <li> count {len(lis('experience'))} != 11")
    check(len(lis("skills")) == 18, f"skills <li> count {len(lis('skills'))} != 18")
    arts = [e for e in by("article") if inside(e, id_="projects")]
    check(len(arts) == 5, f"project articles {len(arts)} != 5")
    feat = [e for e in arts if "featured" in e["attrs"].get("class", "").split()]
    check(len(feat) == 1, "need exactly one .featured project")
    if feat:
        f = feat[0]
        uls = [e for e in by("ul") if any(p_ is f for p_ in e["anc"])]
        n_li = len([e for e in by("li") if uls and any(p_ is uls[0] for p_ in e["anc"])
                    and sum(1 for q in e["anc"] if q["tag"] == "ul") == sum(1 for q in uls[0]["anc"] if q["tag"] == "ul") + 1])
        check(n_li == 3, f"featured first <ul> has {n_li} <li>, need 3")
    for f_ in ("data.js", "script.js"):
        check(not (ROOT / f_).exists(), f"old template gone: {f_} still exists")

    css = (ROOT / "style.css").read_text() if (ROOT / "style.css").exists() else ""
    check("#1e293b" in css and "#38bdf8" in css, "css: navy #1e293b and sky #38bdf8 must both appear")
    check(re.search(r"@media[^{]*900px", css) is not None, "css: @media with 900px missing")
    check(":focus-visible" in css, "css: :focus-visible missing")
    check("@keyframes" not in css and "animation" not in css, "css: no @keyframes/animation allowed")
    check("@import" not in css and not re.search(r"url\(\s*[\"']?https?:", css), "css: no @import or external url()")

    for m in fails:
        print("FAIL:", m)
    if fails:
        sys.exit(1)
    print(f"OK: {n[0]} checks")


main()

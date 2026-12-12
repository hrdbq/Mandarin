"""Build script for Belajar HSK single-file index.html."""
import os
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(__file__).resolve().parent

DATA_FILES = [
    "d1", "d2", "d3",
    "e1", "e2",
    "f1", "f2", "f3", "f4", "f5", "f6",
    "g1", "g2", "g3", "h1", "h2", "g4", "g5",
    "i1", "i2", "i3", "i4",
    "x1", "x2", "x3", "x4", "x5", "x6", "x7",
    "n1", "n2", "n3", "n4",
]

NAV = [
    ("home", "house", "Home", "Dashboard belajar harian"),
    ("learn", "book-open", "Learn", "Materi dan learning path"),
    ("vocabulary", "layers", "Vocabulary", "Kosakata dan flashcards"),
    ("practice", "target", "Practice", "Latihan dan evaluasi"),
    ("progress", "trending-up", "Progress", "Statistik dan perkembangan"),
    ("profile", "user", "Profile", "Pengaturan dan preferensi"),
]


def read_src(name: str) -> str:
    return (SRC / name).read_text(encoding="utf-8")


def build_css() -> str:
    tw_bin = ROOT / "node_modules" / ".bin" / ("tailwindcss.cmd" if os.name == "nt" else "tailwindcss")
    if not tw_bin.exists():
        raise FileNotFoundError(f"Tailwind CLI not found at {tw_bin}. Run 'npm install' first.")
    with tempfile.NamedTemporaryFile(suffix=".css", delete=False) as tmp:
        tmp_path = Path(tmp.name)
    try:
        subprocess.run(
            [str(tw_bin), "-i", str(SRC / "tailwind.css"), "-o", str(tmp_path), "--minify"],
            cwd=str(ROOT),
            check=True,
        )
        return tmp_path.read_text(encoding="utf-8")
    finally:
        tmp_path.unlink(missing_ok=True)


def build(include_n: bool = False) -> Path:
    files = list(DATA_FILES)
    if include_n:
        files.extend(["n1", "n2", "n3", "n4"])

    vocab_chunks = "".join(read_src(f"{f}.js") for f in files)
    data_base = read_src("data_base.js")
    pat = read_src("pat.js")
    app1 = read_src("app1.js")
    nada = read_src("nada.js")
    app2 = read_src("app2.js").replace("%%NADA%%", nada)
    app3 = read_src("app3.js")
    views_new = read_src("views_new.js")
    sync_js = read_src("sync.js")
    css = build_css()

    side_nav = "".join(
        f'<a href="#{h}" data-r="{h}"><span class="g" aria-hidden="true"><i data-lucide="{g}"></i></span>'
        f'<span>{t}<small>{s}</small></span></a>'
        for h, g, t, s in NAV
    )
    bot_nav = "".join(
        f'<a href="#{h}" data-r="{h}"><span class="g" aria-hidden="true"><i data-lucide="{g}"></i></span>{t}</a>'
        for h, g, t, s in NAV
    )

    html = (
        '<!doctype html>\n'
        '<html lang="id">\n'
        '<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
        '<meta name="claude:viewport-fit-sides" content="cover">\n'
        '<title>Belajar HSK</title>\n'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;700&family=Source+Sans+3:wght@400;600;700&display=swap">\n'
        '<script src="https://cdn.jsdelivr.net/npm/lucide@0.468.0/dist/umd/lucide.min.js"></script>\n'
        '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>\n'
        f'<style>{css}</style>\n'
        '</head>\n'
        '<body>\n'
        '<div class="app">'
        '<aside class="side">'
        '<a class="brand" href="#home"><span class="brand-hz" aria-hidden="true">汉</span><span>Belajar HSK</span></a>'
        f'<nav aria-label="Menu utama">{side_nav}</nav>'
        '<span class="count" id="count2"></span>'
        '<div id="auth-btn2"></div>'
        '</aside>'
        '<div style="min-width:0">'
        '<header class="top"><div class="wrap bar">'
        '<a class="brand" href="#home"><span class="brand-hz" aria-hidden="true">汉</span><span>Belajar HSK</span></a>'
        '<div class="flex items-center gap-2"><span class="count" id="count"></span><span id="auth-btn"></span></div>'
        '</div></header>'
        '<main class="wrap" id="view"></main>'
        '</div></div>'
        f'<nav class="bottom" aria-label="Menu utama"><div class="in">{bot_nav}</div></nav>\n'
        '<script>\n'
        f"{vocab_chunks}(function(){{'use strict';\n{data_base}{pat}{app1}{app2}{views_new}{sync_js}{app3}}})();\n"
        '</script>\n'
        '</body>\n'
        '</html>\n'
    )

    out_path = ROOT / "index.html"
    out_path.write_text(html, encoding="utf-8", newline="\n")
    return out_path


if __name__ == "__main__":
    out = build()
    print(f"Built {out} ({out.stat().st_size} bytes)")

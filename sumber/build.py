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

ICONS = {
    "house": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    "book-open": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>',
    "layers": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>',
    "target": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    "trending-up": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    "user": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
}

NAV = [
    ("home", "house", "Home", "Dashboard belajar harian"),
    ("learn", "book-open", "Learn", "Materi dan learning path"),
    ("vocabulary", "layers", "Vocabulary", "Kosakata dan flashcards"),
    ("practice", "target", "Practice", "Latihan dan evaluasi"),
    ("progress", "trending-up", "Progress", "Statistik dan perkembangan"),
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
        f'<a href="#{h}" data-r="{h}"><span class="g" aria-hidden="true">{ICONS[g]}</span>'
        f'<span>{t}<small>{s}</small></span></a>'
        for h, g, t, s in NAV
    )
    bot_nav = "".join(
        f'<a href="#{h}" data-r="{h}"><span class="g" aria-hidden="true">{ICONS[g]}</span><span>{t}</span></a>'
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
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;700&display=swap">\n'
        '<script src="https://cdn.jsdelivr.net/npm/lucide@0.468.0/dist/umd/lucide.min.js"></script>\n'
        '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>\n'
        f'<style>{css}</style>\n'
        '</head>\n'
        '<body>\n'
        '<div class="app">'
        '<aside class="side">'
        '<a class="brand" href="#home"><span class="brand-hz" aria-hidden="true">汉</span><span>HSK</span></a>'
        f'<nav aria-label="Menu utama">{side_nav}</nav>'
        '<span class="count" id="count2"></span>'
        '</aside>'
        '<div style="min-width:0">'
        '<header class="top"><div class="wrap bar topbar">'
        '<div class="top-left">'
        '<a class="brand top-brand" href="#home"><span class="brand-hz" aria-hidden="true">汉</span><span>Belajar HSK</span></a>'
        '<span class="top-title" id="top-title">Home</span>'
        '</div>'
        '<div class="top-right">'
        '<span class="count" id="count"></span>'
        f'<a href="#profile" data-r="profile" class="hdr-prof" aria-label="Profile">{ICONS["user"]}<span>Profile</span></a>'
        '</div>'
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

#!/usr/bin/env python3
"""Adds the Blog link to the menu and footer of the built pages. Safe to run again.

    python3 blog/add-to-menu.py

The main pages come from a Next.js project that isn't in this repository, so their menu lives in
built files. Run this after copying in a new build, unless that build already has a Blog link.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["", "about", "contact", "work", "products", "solutions", "404", "_not-found"]
GREY = "text-zinc-600 transition-colors hover:text-zinc-900"
OLD_LINK = '{href:"/work",label:"Work"},'
NEW_LINK = OLD_LINK + '{href:"/blog/",label:"Blog"},'
changed = []


def save(path, text):
    if not path.exists() or path.read_text(encoding="utf-8") != text:
        path.write_text(text, encoding="utf-8")
        changed.append(str(path.relative_to(ROOT)))


def sub_once(pattern, replacement, text, where):
    text, count = re.subn(pattern, replacement, text, count=1, flags=re.S)
    if count != 1:
        raise SystemExit(f"{where}: the menu isn't where this script expects it. Nothing was added there.")
    return text


def menu_script():
    """Copies the script that draws the menu under a new name, so no visitor gets a stale cached one."""
    for path in (ROOT / "_next/static/chunks").glob("*.js"):
        text = path.read_text(encoding="utf-8")
        if OLD_LINK in text and NEW_LINK not in text and not path.with_stem(path.stem + "b").exists():
            if text.count("(0,t.jsx)(r.default,{href:e.href,") != 2:
                raise SystemExit(f"{path.name}: the menu code has changed. Add the Blog link in the Next.js project instead.")
            text = text.replace(OLD_LINK, NEW_LINK)
            # The blog isn't part of the Next.js app, so its link is a plain one.
            text = text.replace("(0,t.jsx)(r.default,{href:e.href,", '(0,t.jsx)("/blog/"===e.href?"a":r.default,{href:e.href,')
            save(path.with_stem(path.stem + "b"), text)
            return path.stem, path.stem + "b"
    return None


def built_page(path, swap):
    text = path.read_text(encoding="utf-8")
    if swap:
        text = text.replace(f"/{swap[0]}.js", f"/{swap[1]}.js")
    if path.suffix == ".html" and 'href="/blog/"' not in text:
        text = sub_once(r'(<nav [^>]*aria-label="Main">.*?)(<a [^>]*href="/about/">About</a>)',
                        r'\1<a href="/blog/" class="text-zinc-500 transition-colors hover:text-zinc-900">Blog</a>\2', text, path)
        text = sub_once(r'(<footer.*?href="/work/">Work</a></li>)', rf'\1<li><a href="/blog/" class="{GREY}">Blog</a></li>', text, path)
    # The same footer, in the data React reads when it takes over the page.
    for q in ('"', '\\"'):
        link = f'[{q}$${q},{q}li${q},'.replace("$$", "$").replace("li$", "li")
        end = f'{q}children{q}:{q}Work{q}}}]}}]'
        item = (f'{link}{q}/blog/{q},{{{q}children{q}:[{q}${q},{q}a{q},null,{{{q}href{q}:{q}/blog/{q},'
                f'{q}className{q}:{q}{GREY}{q},{q}children{q}:{q}Blog{q}}}]}}]')
        if end in text and item not in text:
            text = text.replace(end, f"{end},{item}")
    save(path, text)


def old_page(path):
    """Services and FAQs still use the earlier design."""
    text = path.read_text(encoding="utf-8")
    if 'href="/blog/"' not in text:
        text = text.replace('<a href="/about/">Our way</a></nav>', '<a href="/about/">Our way</a><a href="/blog/">Blog</a></nav>')
        text = text.replace('<a href="/">Home</a></footer>', '<a href="/blog/">Blog</a><a href="/">Home</a></footer>')
        if text.count('href="/blog/"') != 2:
            raise SystemExit(f"{path}: the menu isn't where this script expects it.")
        save(path, text)


swap = menu_script()
files = [ROOT / "404.html"] + [p for name in PAGES for p in (ROOT / name).glob("*.*") if p.suffix in (".html", ".txt")]
files += [p for name in PAGES for p in (ROOT / name).glob("__next.*/*.txt")]
for path in sorted(set(files)):
    if path.name != "404.html" or path.parent == ROOT:
        built_page(path, swap)
for name in ("services", "faq"):
    old_page(ROOT / name / "index.html")
print(f"{len(changed)} file(s) changed")

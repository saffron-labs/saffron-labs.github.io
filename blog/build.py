#!/usr/bin/env python3
"""Builds the blog: one file in blog/_posts/ becomes one page, and /blog/ lists them all.

    python3 blog/build.py

No dependencies. See "Blog" in README.md for what a post file looks like.
"""
import hashlib
import html
import json
import re
import shutil
from datetime import date
from pathlib import Path

BLOG = Path(__file__).resolve().parent
SITE = "https://saffronlabs.in"
MARK = ('<svg width="28" height="28" viewBox="0 0 42 42" aria-hidden="true" fill="none" stroke="currentColor" '
        'stroke-width="2.4" stroke-linecap="round"><path d="M21 35V8M21 35L8 12M21 35L34 12"/><g fill="currentColor" '
        'stroke="none"><circle cx="21" cy="7" r="2.8"/><circle cx="8" cy="12" r="2.8"/><circle cx="34" cy="12" '
        'r="2.8"/><circle cx="21" cy="35" r="2.8"/></g></svg>')
MENU = [("/products/", "Products"), ("/solutions/", "Solutions"), ("/work/", "Work"),
        ("/blog/", "Blog"), ("/about/", "About"), ("/contact/", "Contact")]
esc = html.escape


def read_post(path):
    """Splits a post file into its settings (between the --- lines) and its text."""
    _, head, body = path.read_text(encoding="utf-8").split("---\n", 2)
    post = {"sources": [], "body": body.strip(), "slug": path.stem[11:]}
    for line in filter(str.strip, head.splitlines()):
        key, value = (part.strip() for part in line.split(":", 1))
        if key == "source":
            post["sources"].append([part.strip() for part in value.split("|")])
        else:
            post[key] = value
    missing = [key for key in ("title", "description", "date") if key not in post]
    if missing:
        raise SystemExit(f"{path.name}: add {', '.join(missing)}")
    if not re.match(r"\d{4}-\d\d-\d\d-[a-z0-9-]+$", path.stem):
        raise SystemExit(f"{path.name}: name it like 2027-01-31-short-title.md")
    for name, label, url in post["sources"]:
        if not url.startswith("https://"):
            raise SystemExit(f"{path.name}: the source for {name} needs an https:// link")
    day = date.fromisoformat(post["date"])
    post["day"] = f"{day.day} {day:%B %Y}"
    return post


def inline(text):
    text = esc(text, quote=False)
    text = re.sub(r"\[([^\]]+)\]\(((?:https://|/|mailto:)[^)\s]+)\)", r'<a href="\2">\1</a>', text)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)


def prompt_box(text):
    """A prompt in its own box with a Copy button (blog/copy.js). The text is copied exactly as written."""
    return ('<div class="prompt"><div class="prompt-bar"><span>Prompt</span>'
            '<button type="button" class="copy" aria-live="polite" hidden>Copy</button></div>'
            f'<pre tabindex="0">{esc(text, quote=False)}</pre></div>')


def to_html(body):
    """Headings (##), lists (-), **bold**, [links](https://...), prompts to copy (```prompt ... ```) and paragraphs."""
    out = []
    parts = re.split(r"^```prompt[ \t]*\n(.*?)\n```[ \t]*$", body, flags=re.M | re.S)
    if any("```" in part for part in parts):
        raise SystemExit("A prompt box isn't closed. Start it with ```prompt and end it with ``` on lines of their own.")
    for number, part in enumerate(parts):
        out += [prompt_box(part.strip())] if number % 2 else blocks(part)
    return "\n".join(out)


def blocks(body):
    out = []
    for block in filter(None, map(str.strip, re.split(r"\n\s*\n", body))):
        if block.startswith("## "):
            out.append(f"<h2>{inline(block[3:])}</h2>")
        elif block.startswith("- "):
            items = "".join(f"<li>{inline(item[2:])}</li>" for item in block.splitlines())
            out.append(f"<ul>{items}</ul>")
        else:
            out.append(f"<p>{inline(' '.join(block.splitlines()))}</p>")
    return out


def fresh(name):
    """The file's address with a mark that changes when the file does, so browsers don't keep an old copy."""
    return f"/blog/{name}?v={hashlib.sha256((BLOG / name).read_bytes()).hexdigest()[:8]}"


def page(title, description, path, main, image=None, extra=""):
    links = "".join(f'<a href="{url}"{" aria-current=page" if url == "/blog/" else ""}>{name}</a>' for url, name in MENU)
    picture = (f'<meta property="og:image" content="{SITE}{image}"><meta name="twitter:card" content="summary_large_image">'
               if image else "")
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} | Saffron Labs</title>
<meta name="description" content="{esc(description)}">
<link rel="canonical" href="{SITE}{path}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{SITE}{path}">
<meta property="og:site_name" content="Saffron Labs">
{picture}
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/blog/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{fresh('blog.css')}">
{extra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wide bar">
<a class="logo" href="/" aria-label="Saffron Labs home">{MARK}SAFFRON LABS</a>
<nav class="menu" aria-label="Main">{links}</nav>
<a class="button small" href="/contact/">Book a call</a>
<details class="phone-menu"><summary aria-label="Menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16"/></svg></summary>
<nav aria-label="Mobile">{links}<a class="button" href="/contact/">Book a call</a></nav></details>
</div></header>
<main id="main">
{main}
</main>
<footer><div class="wide columns">
<div><a class="logo" href="/" aria-label="Saffron Labs home">{MARK}SAFFRON LABS</a><p>Intelligent solutions, crafted in India.</p></div>
<div><h2>Explore</h2><a href="/products/">Products</a><a href="/solutions/">Solutions</a><a href="/work/">Work</a><a href="/blog/">Blog</a></div>
<div><h2>Studio</h2><a href="/about/">About</a><a href="/services/">Services</a><a href="/faq/">FAQs</a><a href="/contact/">Contact</a></div>
<div><h2>Get in touch</h2><a href="mailto:hello@saffronlabs.in">hello@saffronlabs.in</a><a href="https://wa.me/918281696632">WhatsApp</a><a href="https://www.instagram.com/saffron.labs/">Instagram</a></div>
</div><p class="end">© {date.today().year} Saffron Labs. Based in India, working everywhere.</p></footer>
</body>
</html>
"""


def post_page(post):
    path = f"/blog/{post['slug']}/"
    reel = f' <span class="tag">Reel #{esc(post["reel"])}</span>' if "reel" in post else ""
    sources = "".join(f'<li><a href="{esc(url)}"><strong>{esc(name)}</strong><span>{esc(label)}</span></a></li>'
                      for name, label, url in post["sources"])
    sources = f'<section class="sources"><h2>The sources</h2><ul>{sources}</ul></section>' if sources else ""
    image = (f'<img class="cover" src="{esc(post["image"])}" alt="{esc(post.get("image_alt", ""))}" width="1200" height="630">'
             if "image" in post else "")
    data = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": post["title"],
            "description": post["description"], "datePublished": post["date"], "url": SITE + path,
            "author": {"@type": "Organization", "name": "Saffron Labs", "url": SITE}}
    if "image" in post:
        data["image"] = SITE + post["image"]
    data = json.dumps(data).replace("<", "\\u003c")
    main = f"""<article class="post">
<p class="meta"><a href="/blog/">Blog</a><time datetime="{post['date']}">{post['day']}</time>{reel}</p>
<h1>{esc(post['title'])}</h1>
<p class="lead">{esc(post['description'])}</p>
{sources}
{image}
<div class="text">
{to_html(post['body'])}
</div>
<p class="note">Facts checked against the sources on {post['day']}. Spotted a mistake? Write to <a href="mailto:hello@saffronlabs.in">hello@saffronlabs.in</a>.</p>
</article>"""
    extra = f'<meta property="og:type" content="article"><script type="application/ld+json">{data}</script>'
    if 'class="prompt"' in main:
        extra += f'<script src="{fresh("copy.js")}" defer></script>'
    return page(post["title"], post["description"], path, main, post.get("image"), extra)


def list_page(posts):
    cards = ""
    for post in posts:
        image = f'<img src="{esc(post["image"])}" alt="" width="1200" height="630">' if "image" in post else ""
        cards += (f'<li><a href="/blog/{post["slug"]}/">{image}<div><time datetime="{post["date"]}">{post["day"]}</time>'
                  f'<h2>{esc(post["title"])}</h2><p>{esc(post["description"])}</p></div></a></li>\n')
    main = f"""<section class="wide intro">
<p class="eyebrow">Blog</p>
<h1>AI news, with the sources.</h1>
<p class="lead">What happened, why it matters, and what to check today.</p>
<ul class="posts">
{cards}</ul>
</section>"""
    description = "Short AI news from Saffron Labs. What happened, why it matters, what to check today, and the original sources."
    return page("Blog", description, "/blog/", main, posts[0].get("image") if posts else None)


def main():
    posts = sorted(map(read_post, (BLOG / "_posts").glob("*.md")), key=lambda post: (post["date"], post["slug"]), reverse=True)
    slugs = [post["slug"] for post in posts]
    if len(set(slugs)) != len(slugs) or {"images", "_posts"} & set(slugs):
        raise SystemExit("Two posts have the same short title, or one is called 'images'. Rename one.")
    for old in BLOG.glob("*/index.html"):  # a deleted post file also removes its page
        if old.parent.name not in slugs:
            shutil.rmtree(old.parent)
    for post in posts:
        folder = BLOG / post["slug"]
        folder.mkdir(exist_ok=True)
        (folder / "index.html").write_text(post_page(post), encoding="utf-8")
    (BLOG / "index.html").write_text(list_page(posts), encoding="utf-8")
    print(f"Built {len(posts)} post(s): " + ", ".join(f"/blog/{slug}/" for slug in slugs))


if __name__ == "__main__":
    main()

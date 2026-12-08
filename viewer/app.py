"""Local viewer for the presentation videos.

Run:  viewer/run.sh        (or: python viewer/app.py once Flask is installed)
Open: http://127.0.0.1:5000

Menus: books -> chapters (or topics) -> videos. A video page is the deck's own index.html,
served as it is with a player overlay added (play/pause, a scrub bar over the whole video,
full screen). The deck itself plays exactly as it does on its own.
"""
from __future__ import annotations

import json
import os
import sys

from flask import Flask, abort, redirect, render_template, send_from_directory, url_for
from markupsafe import Markup

sys.path.insert(0, os.path.dirname(__file__))
import catalog  # noqa: E402

app = Flask(__name__)
app.jinja_env.globals.update(fmt_hours=catalog.fmt_hours)


def chapter_link(cat: catalog.Category, ch: catalog.Chapter) -> str:
    single = ch.single
    if single:
        return url_for("watch", slug=single.slug)
    return url_for("chapter", cat_slug=cat.slug, ch_slug=ch.slug)


app.jinja_env.globals.update(chapter_link=chapter_link)


def get_category(slug: str) -> catalog.Category:
    for c in catalog.shown_categories():
        if c.slug == slug:
            return c
    abort(404)


@app.route("/")
def home():
    cats = catalog.shown_categories()
    total = sum(c.seconds for c in cats)
    count = sum(c.video_count for c in cats)
    return render_template("home.html", cats=cats, total=total, count=count)


@app.route("/c/<cat_slug>/")
def category(cat_slug):
    cat = get_category(cat_slug)
    return render_template("category.html", cat=cat)


@app.route("/c/<cat_slug>/<ch_slug>/")
def chapter(cat_slug, ch_slug):
    cat = get_category(cat_slug)
    ch = next((c for c in cat.shown_chapters if c.slug == ch_slug), None)
    if ch is None:
        abort(404)
    if ch.single:
        return redirect(url_for("watch", slug=ch.single.slug))
    return render_template("chapter.html", cat=cat, ch=ch)


def back_link(cat: catalog.Category, ch: catalog.Chapter) -> tuple[str, str]:
    if ch.single:
        return url_for("category", cat_slug=cat.slug), cat.title
    return url_for("chapter", cat_slug=cat.slug, ch_slug=ch.slug), f"{ch.label}: {ch.title}"


@app.route("/watch/<slug>")
def watch_redirect(slug):
    return redirect(url_for("watch", slug=slug))


@app.route("/watch/<slug>/")
def watch(slug):
    found = catalog.find_video(slug)
    if not found or not found[2].built:
        abort(404)
    cat, ch, video = found
    if video.youtube:  # the file was uploaded and deleted here: watch it on YouTube
        return redirect(video.youtube)
    html = (video.deck / "index.html").read_text(encoding="utf-8")
    back_url, back_label = back_link(cat, ch)
    config = {"title": video.title, "back": back_url, "backLabel": back_label, "home": url_for("home")}
    # a deck gets the frame-by-frame overlay; a rendered video (deck/video.json) gets the <video> one
    script = "watch.js"
    if video.rendered:
        script = "watch-video.js"
        config["seconds"] = video.seconds
    overlay = (
        f'<link rel="stylesheet" href="{url_for("static", filename="watch.css")}">\n'
        f"<script>window.VIEWER = {json.dumps(config)};</script>\n"
        f'<script src="{url_for("static", filename=script)}"></script>\n'
    )
    i = html.rfind("</body>")
    html = html[:i] + overlay + html[i:] if i >= 0 else html + overlay
    resp = app.response_class(html, mimetype="text/html")
    resp.headers["Cache-Control"] = "no-store"
    return resp


@app.route("/watch/<slug>/<path:filename>")
def deck_file(slug, filename):
    found = catalog.find_video(slug)
    if not found or not found[2].built:
        abort(404)
    return send_from_directory(found[2].deck, filename)


@app.route("/favicon.ico")
def favicon():
    return send_from_directory(app.static_folder, "favicon.svg", mimetype="image/svg+xml")


@app.template_filter("plural")
def plural(n, word):
    return Markup(f"{n} {word}{'' if n == 1 else 's'}")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=bool(os.environ.get("DEBUG")))

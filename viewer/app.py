"""Local viewer for the presentation videos.

Run:  viewer/run.sh        (or: python viewer/app.py once Flask is installed)
Open: http://127.0.0.1:5000

Three shelves (library.py): Books -> chapters -> videos; Papers -> videos; Documentation -> videos.
A level with one video opens it directly. Videos are added in catalog.py, as before.

A video page is the deck's own index.html, served as it is with a player overlay added
(play/pause, a scrub bar over the whole video, full screen).
"""
from __future__ import annotations

import json
import os
import sys

from flask import Flask, abort, redirect, render_template, send_from_directory, url_for
from markupsafe import Markup

sys.path.insert(0, os.path.dirname(__file__))
import catalog  # noqa: E402
import library  # noqa: E402

app = Flask(__name__)
app.jinja_env.globals.update(fmt_hours=catalog.fmt_hours, SHELVES=library.SHELVES)


def lib() -> library.Library:
    # built per request: a video appears as soon as its deck is built
    return library.build()


def item_link(it: library.Item) -> str:
    one = it.single
    if one:
        return url_for("watch", slug=one.slug)
    return url_for("item", shelf=it.shelf, slug=it.slug)


def group_link(it: library.Item, g: library.Group) -> str:
    one = g.single
    if one:
        return url_for("watch", slug=one.slug)
    return url_for("group", slug=it.slug, group=g.slug)


app.jinja_env.globals.update(item_link=item_link, group_link=group_link)


@app.route("/")
def home():
    L = lib()
    shelves = []
    for key, (title, tagline) in library.SHELVES.items():
        items = L.shelves[key]
        shelves.append({"key": key, "title": title, "tagline": tagline, "count": len(items),
                        "videos": sum(i.video_count for i in items), "seconds": sum(i.seconds for i in items)})
    return render_template("home.html", shelves=shelves,
                           count=sum(s["videos"] for s in shelves), total=sum(s["seconds"] for s in shelves))


@app.route("/<any(books, papers, docs):shelf>/")
def shelf(shelf):
    L = lib()
    title, tagline = library.SHELVES[shelf]
    return render_template("shelf.html", shelf=shelf, title=title, tagline=tagline, items=L.shelves[shelf])


@app.route("/<any(books, papers, docs):shelf>/<slug>/")
def item(shelf, slug):
    it = lib().item(shelf, slug)
    if it is None:
        abort(404)
    if it.single:
        return redirect(url_for("watch", slug=it.single.slug))
    if shelf == "books":
        return render_template("book.html", it=it)
    return render_template("videos.html", it=it, group=None)


@app.route("/books/<slug>/<group>/")
def group(slug, group):
    it = lib().item("books", slug)
    g = next((g for g in it.groups if g.slug == group), None) if it else None
    if g is None:
        abort(404)
    if g.single:
        return redirect(url_for("watch", slug=g.single.slug))
    return render_template("videos.html", it=it, group=g)


# the old menus' addresses: /c/<category>/ and /c/<category>/<chapter>/
@app.route("/c/<cat_slug>/")
@app.route("/c/<cat_slug>/<ch_slug>/")
def old_category(cat_slug, ch_slug=None):
    L = lib()
    for key, items in L.shelves.items():
        for it in items:
            if it.slug == cat_slug:
                return redirect(url_for("item", shelf=key, slug=it.slug))
    return redirect(url_for("home"))


def back_link(video_slug: str) -> tuple[str, str]:
    found = lib().locate(video_slug)
    if not found:
        return url_for("home"), "Library"
    it, g = found
    if it.single:
        return url_for("shelf", shelf=it.shelf), library.SHELVES[it.shelf][0]
    if it.shelf == "books" and not g.single:
        return url_for("group", slug=it.slug, group=g.slug), f"{g.label}: {g.title}"
    return url_for("item", shelf=it.shelf, slug=it.slug), it.title


@app.route("/watch/<slug>")
def watch_redirect(slug):
    return redirect(url_for("watch", slug=slug))


@app.route("/watch/<slug>/")
def watch(slug):
    found = catalog.find_video(slug)
    if not found or not found[2].built:
        abort(404)
    video = found[2]
    if video.youtube:  # the file was uploaded and deleted here: watch it on YouTube
        return redirect(video.youtube)
    html = (video.deck / "index.html").read_text(encoding="utf-8")
    back_url, back_label = back_link(slug)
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


app.template_filter("clean")(library.clean)


@app.template_filter("plural")
def plural(n, word):
    return Markup(f"{n} {word}{'' if n == 1 else 's'}")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=bool(os.environ.get("DEBUG")))

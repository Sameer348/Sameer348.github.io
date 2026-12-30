#!/usr/bin/env python3
"""Add a game (or an app) to the portfolio: card, own page, screenshots, banner and icon.

python3 tools/add_game.py --id dead_throttle --name "Dead Throttle" \
  --full "Dead Throttle: Zombie Car Game" --kind "Racing · Zombies" --genre arcade \
  --short "One or two sentences for the card." --platform "Android" \
  --icon store/play_icon_512.png --banner store/feature_graphic_1024x500.png \
  --listing store/STORE_LISTING.md --shots store/screenshots/iphone/*.png \
  [--appstore 1234567890] [--play com.package.name] [--apk Game-1.0.0.apk]
Apps go on their own page: add --app, use an app --genre (work study life create phone),
--tags "No ads" "Offline" (true claims only), --price Free and optionally
--site URL --site-label "Download".
Needs Pillow. Commit and push main afterwards; the website updates itself.
"""
import argparse, json, re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PAGE, IMG = ROOT / "index.html", ROOT / "img"
GENRES = ["puzzle", "arcade", "board", "music", "kids", "casual"]
APP_GENRES = ["work", "study", "life", "create", "phone"]


def description(text):
    """Text under the store listing's (full) description heading."""
    out, on = [], False
    for line in text.splitlines():
        if not on:
            on = bool(re.match(r"\W*(full )?description\b(?!.*\buse\b)", line, re.I))
        elif re.match(r"#{1,4} |\*\*[^*]+(:\*\*|\*\* +\()", line):
            break
        elif line.startswith("```"):
            if any(out):  # closing fence of a fenced description
                break
        else:
            out.append(line)
    return "\n".join(out).strip()


def add_entry(page, entry, details, into="games"):
    """Return the page with the entry first in `games` or `apps` and its details in `DT`."""
    if f"i:'{entry['i']}'" in page:
        raise SystemExit(f"{entry['i']} is already in the portfolio")
    js = lambda v: str(v) if isinstance(v, int) else json.dumps(v, ensure_ascii=False).replace("</", "<\\/")
    row = " {" + ",".join(f"{k}:" + (f"'{v}'" if k == "i" else js(v)) for k, v in entry.items()) + "},\n"
    head = f"const {into}=[\n"
    start = page.index(head) + len(head)
    page = page[:start] + row + page[start:]
    m = re.search(r"^const DT=(\{.*\});$", page, re.M)
    data = json.loads(m[1])
    data[entry["i"]] = details
    new = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return page[: m.start(1)] + new + page[m.end(1):]


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    for a in "id name full kind short icon banner listing".split():
        p.add_argument("--" + a, required=True)
    p.add_argument("--genre", required=True, choices=GENRES + APP_GENRES)
    p.add_argument("--app", action="store_true")
    p.add_argument("--tags", nargs="*", default=[])
    p.add_argument("--price", default="Free")
    p.add_argument("--site")
    p.add_argument("--site-label")
    p.add_argument("--shots", required=True, nargs="+")
    p.add_argument("--platform", default="Android")
    p.add_argument("--appstore")
    p.add_argument("--play")
    p.add_argument("--apk")
    a = p.parse_args()
    if a.genre not in (APP_GENRES if a.app else GENRES):
        p.error("that --genre belongs to the other list (see --app)")
    if not re.fullmatch(r"[a-z_]+", a.id):
        p.error("--id may only use a-z and _")
    desc = description(Path(a.listing).read_text())
    if len(desc) < 200:
        p.error(f"found only {len(desc)} characters of description in {a.listing}")

    shots = [Image.open(f).convert("RGB") for f in a.shots[:8]]
    entry = dict(n=a.name, k=a.kind, g=a.genre, i=a.id, f=a.id, d=a.short)
    if a.appstore: entry["as"] = a.appstore
    if a.play: entry["gp"] = a.play
    if a.apk: entry["ap"] = a.apk
    if a.app:
        entry |= dict(tg=a.tags, pr=a.price)
        if a.site: entry["ws"] = a.site
        if a.site_label: entry["wl"] = a.site_label
    else:
        entry["nw"] = 1
    details = dict(full=a.full, desc=desc, plat=a.platform,
                   shots=[{"f": f"{a.id}_{n}", "l": int(s.width > s.height)} for n, s in enumerate(shots, 1)])
    page = add_entry(PAGE.read_text(), entry, details, "apps" if a.app else "games")  # fails before any file is written

    for n, s in enumerate(shots, 1):
        s.thumbnail((840, 840) if s.width > s.height else (420, 1000), Image.LANCZOS)
        s.save(IMG / "shots" / f"{a.id}_{n}.webp", quality=78)
    Image.open(a.icon).convert("RGB").resize((192, 192), Image.LANCZOS).save(IMG / f"icon_{a.id}.webp", quality=82)
    Image.open(a.banner).convert("RGB").resize((1024, 500), Image.LANCZOS).save(IMG / f"fg_{a.id}.webp", quality=80)
    PAGE.write_text(page)
    print(f"Added {a.name}: {len(shots)} screenshots, {len(desc)} characters of description")


if __name__ == "__main__":
    main()

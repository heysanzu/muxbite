#!/usr/bin/env python3
"""Collects the latest gaming headlines from public RSS/Atom feeds into data/headlines.json.
Only titles, links, source names and dates are stored (no article text)."""
import json, sys, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "headlines.json"
FEEDS = [
    ("PC Gamer", "https://www.pcgamer.com/rss/"),
    ("GamesRadar", "https://www.gamesradar.com/rss/"),
    ("Eurogamer", "https://www.eurogamer.net/feed"),
    ("Rock Paper Shotgun", "https://www.rockpapershotgun.com/feed"),
    ("GameSpot", "https://www.gamespot.com/feeds/news/"),
    ("IGN", "https://feeds.feedburner.com/ign/news"),
    ("Dot Esports", "https://dotesports.com/feed"),
]
PER_FEED, MAX_ITEMS, MAX_PER_SOURCE = 6, 12, 3
UA = {"User-Agent": "Mozilla/5.0 (compatible; MuxbiteHeadlines/1.0; +https://muxbite.com)"}

def local(tag):
    return tag.rsplit("}", 1)[-1]

def parse_date(text):
    if not text:
        return None
    text = text.strip()
    try:
        d = parsedate_to_datetime(text)
    except Exception:
        try:
            d = datetime.fromisoformat(text.replace("Z", "+00:00"))
        except Exception:
            return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d.astimezone(timezone.utc)

def parse_feed(xml_bytes, source):
    root = ET.fromstring(xml_bytes)
    items = []
    for node in root.iter():
        if local(node.tag) not in ("item", "entry"):
            continue
        title = link = date = None
        for ch in node:
            n = local(ch.tag)
            if n == "title":
                title = (ch.text or "").strip()
            elif n == "link":
                link = (ch.get("href") or ch.text or "").strip() or link
            elif n in ("pubDate", "published", "updated", "date") and date is None:
                date = parse_date(ch.text)
        if title and link and link.startswith("http"):
            items.append({"title": " ".join(title.split()), "link": link, "source": source,
                          "date": (date or datetime.now(timezone.utc)).isoformat(timespec="seconds")})
        if len(items) >= PER_FEED:
            break
    return items

def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()

def main():
    allitems = []
    for name, url in FEEDS:
        try:
            got = parse_feed(fetch(url), name)
            print(f"{name}: {len(got)}")
            allitems += got
        except Exception as e:
            print(f"{name}: skipped ({e})")
    seen, items, per = set(), [], {}
    for it in sorted(allitems, key=lambda x: x["date"], reverse=True):
        k = it["title"].lower()
        if k in seen or per.get(it["source"], 0) >= MAX_PER_SOURCE:
            continue
        seen.add(k)
        per[it["source"]] = per.get(it["source"], 0) + 1
        items.append(it)
    items = items[:MAX_ITEMS]
    if not items:
        print("No headlines fetched; keeping the existing file.")
        return 0
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    if old.get("items") == items:
        print("No change.")
        return 0
    OUT.write_text(json.dumps({"updated": datetime.now(timezone.utc).isoformat(timespec="seconds"), "items": items},
                              ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {len(items)} headlines.")
    return 0

if __name__ == "__main__":
    sys.exit(main())

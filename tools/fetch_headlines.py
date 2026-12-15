#!/usr/bin/env python3
"""Daily collector.
1) Gaming headlines from public RSS/Atom feeds -> data/headlines.json (titles, links, sources, dates only).
2) Latest Muxbite videos from the YouTube channel feed -> data/videos.json."""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"
OUT = DATA / "headlines.json"
VIDEOS_OUT = DATA / "videos.json"
KINDS_OUT = DATA / "video_kinds.json"   # remembers which videos are Shorts, so each one is checked only once
SHORTS_URL = "https://www.youtube.com/shorts/{}"
CHANNEL_ID = "UCn64ljouWtmBO8Dp2-FW4nQ"  # @muxbite
VIDEOS_FEED = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
MAX_VIDEOS = 15          # the free YouTube feed only ever lists the newest 15
MAX_VIDEOS_API = 500       # with an API key we page through the whole channel
UPLOADS_PLAYLIST = "UU" + CHANNEL_ID[2:]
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

def parse_videos(xml_bytes):
    root = ET.fromstring(xml_bytes)
    out = []
    for entry in root.iter():
        if local(entry.tag) != "entry":
            continue
        vid = title = date = None
        for ch in entry:
            n = local(ch.tag)
            if n == "videoId":
                vid = (ch.text or "").strip()
            elif n == "title":
                title = " ".join((ch.text or "").split())
            elif n == "published":
                date = parse_date(ch.text)
        if vid and title:
            out.append({"id": vid, "title": title,
                        "link": f"https://www.youtube.com/watch?v={vid}",
                        "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg",
                        "date": (date or datetime.now(timezone.utc)).isoformat(timespec="seconds")})
    out.sort(key=lambda x: x["date"], reverse=True)
    return out[:MAX_VIDEOS]

def fetch_all_videos_api(key):
    """Pages through the channel's uploads playlist (needs a free YouTube Data API key)."""
    out, token = [], None
    for _ in range(MAX_VIDEOS_API // 50):
        q = {"part": "snippet,contentDetails", "playlistId": UPLOADS_PLAYLIST, "maxResults": 50, "key": key}
        if token:
            q["pageToken"] = token
        data = json.loads(fetch("https://www.googleapis.com/youtube/v3/playlistItems?" + urllib.parse.urlencode(q)))
        for it in data.get("items", []):
            sn, cd = it.get("snippet", {}), it.get("contentDetails", {})
            vid, title = cd.get("videoId") or sn.get("resourceId", {}).get("videoId"), " ".join((sn.get("title") or "").split())
            if not vid or title in ("Private video", "Deleted video"):
                continue
            date = parse_date(cd.get("videoPublishedAt") or sn.get("publishedAt")) or datetime.now(timezone.utc)
            out.append({"id": vid, "title": title, "link": f"https://www.youtube.com/watch?v={vid}",
                        "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", "date": date.isoformat(timespec="seconds")})
        token = data.get("nextPageToken")
        if not token:
            break
    out.sort(key=lambda x: x["date"], reverse=True)
    return out[:MAX_VIDEOS_API]

class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None

def is_short(vid):
    """YouTube serves /shorts/<id> only for Shorts (200); normal videos get redirected (3xx).
    Returns True / False, or None when it can't tell (network error, rate limit)."""
    req = urllib.request.Request(SHORTS_URL.format(vid), headers=UA, method="HEAD")
    try:
        with urllib.request.build_opener(_NoRedirect).open(req, timeout=15) as r:
            return r.status == 200
    except urllib.error.HTTPError as e:
        return False if 300 <= e.code < 400 else None
    except Exception:
        return None

def drop_shorts(items):
    kinds = json.loads(KINDS_OUT.read_text(encoding="utf-8")) if KINDS_OUT.exists() else {}
    before, checked = dict(kinds), 0
    for v in items:
        if v["id"] in kinds:
            continue
        if "#shorts" in v["title"].lower():
            kinds[v["id"]] = "short"
            continue
        r = is_short(v["id"])
        if r is None:
            continue
        kinds[v["id"]] = "short" if r else "video"
        checked += 1
        time.sleep(0.15)
    if kinds != before:
        KINDS_OUT.write_text(json.dumps(kinds, indent=0, sort_keys=True), encoding="utf-8")
    kept = [v for v in items if kinds.get(v["id"]) != "short"]
    print(f"Videos: {len(items) - len(kept)} Shorts removed, {len(kept)} kept ({checked} newly checked).")
    return kept

def update_videos():
    items = []
    key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    if key:
        try:
            items = fetch_all_videos_api(key)
            print(f"Videos: {len(items)} from the YouTube API.")
        except Exception as e:
            print(f"Videos: API failed ({type(e).__name__}); using the free feed instead.")
    if not items:
        try:
            items = parse_videos(fetch(VIDEOS_FEED))
        except Exception as e:
            print(f"Videos: skipped ({type(e).__name__})")
            return
    if not items:
        print("Videos: none found; keeping the existing file.")
        return
    items = drop_shorts(items)
    if not items:
        print("Videos: only Shorts found; keeping the existing file.")
        return
    old = json.loads(VIDEOS_OUT.read_text(encoding="utf-8")) if VIDEOS_OUT.exists() else {}
    if old.get("items") == items:
        print("Videos: no change.")
        return
    VIDEOS_OUT.write_text(json.dumps({"updated": datetime.now(timezone.utc).isoformat(timespec="seconds"), "items": items},
                                     ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Videos: wrote {len(items)}.")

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
    update_videos()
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

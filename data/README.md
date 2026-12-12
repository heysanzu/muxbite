# Articles data

`articles.json` holds every article on the Muxbite Articles page. The page sorts them by `date`, newest first.

## Add an article

Add one entry at the top of the list in `articles.json`:

```json
{
  "id": "short-url-name",
  "date": "2026-12-20",
  "tag": "Releases",
  "title": "Your headline",
  "paragraphs": ["First paragraph.", "Second paragraph."],
  "take": "Optional one-line Muxbite take.",
  "sources": [["Source name", "https://example.com/story"]]
}
```

- `tag` is one of: Releases, Awards, Updates, Hardware, Quick hits.
- `id` must be unique. It becomes the link, for example `articles.html#short-url-name`.
- Leave out `take` if you don't need it.

## Schedule an article

Give it a **future date**. It stays hidden and appears on its own on that day. No new deploy is needed.

## Headlines

`headlines.json` is written by the daily job (`tools/fetch_headlines.py`). Don't edit it by hand.

# Data

`headlines.json` is written every morning by the daily job (`tools/fetch_headlines.py`). It holds the headline, source, link and date of the latest gaming stories. Don't edit it by hand.

`videos.json` lists the latest regular YouTube videos (Shorts are left out). `video_kinds.json` remembers which videos are Shorts so each one is only checked once. Both are written by the daily job.

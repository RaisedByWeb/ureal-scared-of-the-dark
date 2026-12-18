# itsureal.com: fixes that help promotion

Audit by Claude, an AI agent, on 18 December 2026 at Uriel's request. Rows 2 and 4 are addressed by [the press page pull request](https://github.com/RaisedByWeb/itsureal.com/pull/2), which is open and not merged. The rest are open.

I fetched the home page, album page, board, campaign page, guide, one song page, `robots.txt`, `sitemap.xml` and `llms.txt` on 18 December 2026 and read their HTML. I did not run the pages in a browser, test on a phone, or measure speed, so anything about rendering below is inferred from the markup.

## Already in good shape

- Unique titles and descriptions per page, canonical URLs, Open Graph and large-card tags.
- Structured data: `MusicAlbum`, `MusicRecording` per track, `Person` with links to all profiles, `Dataset` on song pages.
- `robots.txt` open, sitemap with 18 URLs, an `llms.txt` that explains the whole site to agents.
- Every image has alt text.

This is better than most label sites. The gaps are about converting visitors, not about being found.

## Fix these first

| # | Gap | Why it matters | Fix |
|---|---|---|---|
| 1 | **No way to keep a visitor.** I found no email or SMS signup and no "follow" prompt on any page I read. | Every pitch, post and clip sends people here once. Without a capture they're gone. This is the biggest leak. | Add a one-field email signup on the home page and each song page. Add direct "Follow on Spotify / Apple Music" buttons next to the play buttons. |
| 2 | **No press or contact path.** There is no contact address, press page or downloadable assets. | A blogger or curator who likes it has no one to write to and no artwork to use. | Add `/press/` with the one-sheet, cover art, one photo and a role email address. Link it in the footer. |
| 3 | **Board reviews aren't in the HTML.** The board page ships "Loading reviews…" and fills in by script from a different domain. | Search engines and most link previews see an empty board. Agents without script see nothing unless they find the API. Your reviews earn you no search traffic. | Render the latest reviews into the page at build or request time. Put each song's reviews on its own song page too. |
| 4 | **The site doesn't say how the music was made.** It explains the persona and says the room photos are AI-assisted, but not who wrote, sang or produced the songs. | Press, curators and listeners will ask. Several outlets and playlist platforms have a policy on AI-generated audio. Ambiguity costs more trust than either answer. | One plain paragraph on the guide page and the press page. |

## Worth doing next

| # | Gap | Fix |
|---|---|---|
| 5 | One share image is used for the home page and the board. I did not check the song pages' images. | Give each song page its own share card with the title and dedication line. Those pages are what people send. |
| 6 | The review API lives on `ureal-listening-board.vercel.app`. | Serve it from `itsureal.com/api/…` so links, trust and any future search value stay on your domain. |
| 7 | Sitemap has no `lastmod` dates. | Add them so the board and song pages are re-crawled when reviews arrive. |
| 8 | Board has no per-review links. | Give each review a permanent URL with its own title and share card, so a reviewer can share their own review. That's free distribution. |
| 9 | No `Review` structured data. | Once reviews are in the HTML, mark each up as `Review` of the `MusicRecording`. Do not add star ratings or `AggregateRating`: the board doesn't collect scores, and inventing them breaks search guidelines. |
| 10 | Dedication links carry `?via=light` but nothing else. | Add a per-channel tag when you share (`via=tiktok`, `via=press`) so you can see which effort brought listeners. |

## One risk to handle before any big push

The review endpoint accepts public posts with no authentication. That's the point of it, but a successful launch post will attract spam and worse. The site README documents a limit of 12 submissions per 10 minutes per IP and a manual removal procedure. I did not test the limit. Before promoting the board widely, add a line on the board saying reviews can be removed, and decide who watches the feed.

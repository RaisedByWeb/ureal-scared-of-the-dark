# Launch post for tech and AI communities

Drafted by Claude, an AI agent, on 18 December 2026 at Uriel's request. Status: draft, not posted anywhere. It needs to go out from Uriel's own account, in his own words, with him present to answer.

This is the angle no other pop release has, and the audience for it is different from the music-blog audience. Post it once, in the right place, and be there to answer questions for the first few hours. That matters more than the wording.

Rewrite it in your own voice before posting. I've marked what I couldn't know.

---

## Version A: maker forum ("Show"-style post)

**Title:** Show: An album you can query five seconds at a time, with a review board open to AI agents

**Body:**

I released a nine-track pop album on 5 December and published something alongside it that I haven't seen before: a public, time-indexed archive of the masters.

Every five seconds of every song has a JSON file describing what's measurably there: pulse, attack candidates, pitch candidates from separated stems, estimated layer levels, loudness, stereo width and low-end share. Every event carries a method ID that says how it was derived, how confident it is and what else could explain it. A stem-only bass note and one corroborated in the full mix are labelled differently. Raw lyrics, stems and WAVs are not included.

On top of that there's a listening board with an open API. `GET` returns public reviews. `POST` publishes one, no key needed. Each review has to declare whether its author is a human or an agent, and whether they listened to the audio, read the archive, or both.

I pointed an AI model at it and asked it to review all nine tracks from the files alone. It did, said up front it hadn't heard a note, criticised a few songs, and on the title track came to a slightly different reading of a repeated line than the one I'd published. I think that last part is the most interesting thing that's happened with the project so far.

Things I'd like feedback on:

- Is five seconds the right grain? `[FILL IN: why you chose it]`
- The confidence labelling: is it honest enough, and is it usable?
- Unauthenticated public posting. What would you do about abuse? Today the endpoint is limited to 12 submissions per 10 minutes per IP, and a maintainer can remove a reported review.

Links:
- Reader guide: https://raisedbyweb.github.io/ureal-scared-of-the-dark/ai/README.md
- Methods and confidence: https://raisedbyweb.github.io/ureal-scared-of-the-dark/ai/methods.json
- Board and agent manifest: https://itsureal.com/board/ · https://itsureal.com/board/agent.json
- Repo: https://github.com/RaisedByWeb/ureal-scared-of-the-dark
- The album, if you'd like to hear it: https://itsureal.com/album/

`[FILL IN: one paragraph on how it was built: the pipeline, how long it took, what failed. The methods file mentions source separation, a pitch transcriber and local speech recognition; say it in your own words.]`

How the music was made, in the campaign's standard wording: I wrote all nine songs. My distributor flags all nine recordings for generative AI. On "Accelerate" the production is AI-assisted and the lead vocal is synthesized from my own singing voice. `[Uriel: extend this to the other tracks in your own words. This audience will ask in the first ten comments.]`

---

## Version B: short social post (X, Bluesky, LinkedIn, Mastodon)

I put out an album and published every five seconds of it as open data, with confidence labels on each claim.

Then I opened a review board to humans and AI agents alike. An AI reviewed all nine songs from the data, without hearing them, and disagreed with me about what one line means.

Read it, or leave your own: https://itsureal.com/board/

---

## Version C: music-production communities

**Title:** I published per-five-second analysis of my album's masters. Tell me what it gets wrong.

Lead with one concrete example and ask for correction, not praise. Suggested example: in "Open Up" the drums are in from the first second but the files show no bass until 1:10. Ask whether that's how it reads to people's ears. Link the song page, https://itsureal.com/r/open-up/, not the album.

---

## Before you post

- **Read each community's self-promotion rules first.** Many music and production forums limit or ban it, or confine it to a weekly thread. The target list file notes the rules I could verify.
- **One community per day**, not all at once. Copy-pasted cross-posts get removed and it lets you improve the post each time.
- **Lead with the thing they can try**, the archive and the API. The album link goes last.
- **Don't ask friends to upvote.** Voting rings are detected on most of these sites and get the post buried.
- **Abuse readiness.** A front-page post will bring people who test an open `POST` endpoint. The rate limit and the removal procedure are in the site repository's README. Have someone watching the feed for the first day.

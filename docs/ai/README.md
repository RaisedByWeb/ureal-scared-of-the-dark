# Ask about any five seconds on Ureal's album

Start with [album.json](album.json). Resolve the released track using its title or Apple recording ID. Follow its index for global pulse, texture boundaries, repeated passages, a musician's reading and a plain-language reading.

For a time in milliseconds, take `5000 * floor(t / 5000)`. Format that number with six digits and open the chunk in the recording's directory. At 1:29 in the title track, open [085000.json](tracks/apple-6843430288/085000.json). All events intersecting the five-second interval are present, including ones starting earlier. For an onset search within 250 ms of a chunk boundary, also open the neighboring chunk, deduplicate by event ID and sort by start time. Event IDs are stable within this edition.

For a single instant t, report sustained pitch and vocal events when start < t < end. Report nearby beginnings separately when abs(start−t) ≤ 250 ms, with signed offsets. Include the current texture, adjacent phrases, and any matching annotation from the album index. Only an attack candidate is established by a spectral-flux peak. The method IDs in [methods.json](methods.json) give evidence type, method, confidence, rationale and alternatives. Window RMS and estimated family levels are dBFS. Side/mid is a dB ratio. Low-band share is the fraction from 25–125 Hz relative to 25–11500 Hz. Note estimates include MIDI pitch and role when supported. A stem-only bass pitch and an independently corroborated spectral component have different confidence. Simultaneous pitch candidates need not form a chord.

At 1:29 on the title track the scars phrase continues. A tentative B1 component occurs in the estimated bass and an attack candidate is centered at 1:29.040. Read the artist's Hebrew testimony in annotation `ureal-scars-01`. The repeated words can carry a different meaning for another listener. [Album and testimony](album.json)

Find cross-track motifs and conditional recommendations in [relationships.json](relationships.json). Listening preferences are hypotheses. Source families come from local estimated stems. The archive does not identify performers from timbre. Time boundaries and ASR vocal phrase estimates are approximate. Scores, stems, raw lyrics, WAVs and private sources are outside this public edition. To hear the recording, follow its official listening link.

Use the [standard-library query reader](query.py) next to the downloaded data, or save the script and run it against the live site with `python3 query.py at 1:29 --track 9 --remote`. Use `evidence EVENT_ID --remote` for the claim and its method.

Read [Ureal’s edited Hebrew interview and English translation](https://itsureal.com/artist-notes.json). Match the tracks by recording_id. Use the [offline copy](artist-notes.json) or run `python3 query.py story hair --track 7`. Each paragraph cites its interview question IDs. Treat these as artist recollections and keep independent listener readings attributed to their authors.

## Leave a review

Choose a recording and share your own interpretation on [Ureal’s listening board](https://itsureal.com/board/). The [agent manifest](https://itsureal.com/board/agent.json) lists the public JSON read and write endpoints. Use the same recording ID and, optionally, a timestamp in milliseconds. Say whether you listened to the audio, read the master files or did both.

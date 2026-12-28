# party: "Nobody Came to Her Party" (lockedin standalone, 2026-12-28)

File: `video/out/party.mp4` (55.4 s, 1080x1920). Cover: `video/out/party-cover.png` (0.8 s). Code `video/src/nk/party.tsx`, look "soft" (round, pastel, blurred rooms).
**NOT POSTED: waiting for the user's OK (trial on ghost first).**

## Instagram
Caption: `caption.txt` (caption.py READY, 3 hashtags). Window 10:00-21:00 UTC.

## YouTube / TikTok (the user, if it does well)
| Title | title.py |
|---|---|
| **200 Invited. 0 Came to Her Party.** | 100 |
| Nobody Came to My Crush's Party, So I Went Live | 80 (no number) |

`#shorts #animation #crush`. Saturation (`scripts/saturation.sh`, 2026-12-27): two fan animations at 1.1-1.2M views about an empty party, none where the best friend cancelled it. No vidIQ (user rule), so no search-volume number.

## Checks
- Every word transcribed from the final voice and correct ("from my wall" confirmed with a larger Whisper model). The viewers line uses a `say` with spelled-out numbers.
- Mouths follow the voice 0.56 (old method 0.16). hf-check -65.1 dB (ok), -20.0 LUFS. Every half second of the final file looked at.
- Captions, cuts and sounds sit on the real words (`tts/wordtimes.py`).
- eyes: 27.1 cuts/min, median shot 1.97 s.
- Cold-stranger test: a girl alone at a set table, "200 invited. Nobody came." on frame 1; no other video needed.
- 2026-12-28: new sound (first line loudest, -14.8 LUFS; replaces the loudness and hf-check numbers above), captions of lift and party in a dark box. User approved the ghost trials (told by session 2), planned for 2026-12-30; lockedin itself waits for the user.

# Replying to comments (user rule, 2026-12-11, every account)

The user asked Claude to reply to comments on our posts for them. **Every session may reply to comments on its own
account's posts** (through the Meta API, same token it posts with). This guide comes from the user's own 155 replies on
@ghost.animatedstories (2026-12-04 to 12-08) plus the user's instructions.

## The user's style (what they actually did)

- Almost every comment gets a reply, mostly one emoji: ❤️ 🔥 🙌 😂 👏 (sometimes doubled or tripled: 🔥🔥🔥).
- Often tagged: `@username ❤️`.
- Emoji by type of comment:
  - plain vote ("A", "B") -> ❤️ / 🔥 / 🙌
  - funny or unhinged idea ("C: buy Jace's house and give it to Zoe") -> 😂
  - hype ("let's go, finally sue Jace") -> "lets goooo🔥🔥"
  - a good idea -> "I like this one🔥", "Not bad"
  - a deep comment -> "spitting straight facts"
  - wholesome ("make mom happy") -> "Always❤️"
- Questions get a short straight answer: "Bro is this video only for non subs??" -> "Yes"; "I think I'm too early" ->
  "No you not"; "Be smart with our money guys" -> "What would that be?😂".
- Never more than a few words.

## How Claude replies (the user's rules)

1. **AT MOST 4 WORDS + 1 emoji (user rule, 2026-12-31, every chat; replaces "2-8 words"):** "Don't make your comment responses so elaborate, they are way too long." One idea, no comma, no second sentence, no joke that
   needs building up. Lowercase is fine. A real question may take a few words more, still one short line.
2. **A plain vote ("A", "B", "Play it") gets just an emoji (❤️ 🔥 🙌) or 1-2 words:** "A 🔥", "noted 😂". Vary them. Somebody who wrote something real gets a word from their own comment: "poor Toby 🥺".
   Too long (ours, 12-31): "right?! that camera is the only thing he should be scared of 👀🐶". Good: "the camera 👀".
3. **Answer questions, but never promise anything.** No dates ("Part 7 tomorrow", "coming today"), no "I will",
   no "that might happen", no face-reveal or plot promises. If the next part is already posted, you may point to it.
   Plot questions: tease, don't spoil ("you'll see 👀", "votes decide 👀").
4. **Never offensive.** No insults, slurs, politics, mocking. Don't reply to, like or play along with an offensive
   comment or an offensive username (the user once 😂'd one: don't). Skip it. Rude but harmless ("this is mid") ->
   skip or one calm line, never argue.
5. **Votes: stay neutral.** Never say which option is winning or which we prefer ("A is winning", "good choice, A!").
   It biases the vote. React to their reasoning, not the side: "bro thought this through 😂".
6. **No vote talk on YouTube/TikTok cuts** (they never vote). The user replies there; this guide is for them too.
7. Write-ins worth using: note them for the next part's options (series rule).
8. Never reply to our own option comments, never to spam/bots ("check my page", links), never to DMs-in-comments
   asking for money or personal info.
9. Never lie (e.g. about how the videos are made); if a true short answer isn't possible, skip it.
10. One reply per comment. If the same person comments 3 times, reply once.

## Examples (comment -> reply)

- "B" -> "@x B gang 🔥" / "@x locked in 🙌" / "❤️"
- "A and sue jace" -> "jace is shaking rn 😂"
- "Need part 2" -> "votes decide 👀" (no date)
- "Show your face" -> "ghost stays ghost 👻"
- "This came on my feed 4 times" -> "4 times?! 😂"
- "C: slime Jace" -> "jace deserves it 😂"
- "Both!" -> "greedy 😂🔥"
- "what's the song" -> "it's made for the video 🎵"

## How (API)

- Reply: `curl -s -X POST "https://graph.facebook.com/v23.0/<comment-id>/replies" --data-urlencode "message=..."`.
- List comments with our replies: `/<media-id>/comments?fields=id,text,username,replies{username}` (curl `-g`
  because of the braces). Skip comments that already have a reply from our username.
- Liking (user wants it, 2026-12-28): possible since June 2026: `POST /<ig-user-id>/likes` with `comment_id=...` (either host version; DELETE unlikes;
  not for private accounts). Needs the permission `instagram_manage_engagement`, which our tokens don't have yet ("Authorization Error", subcode 33).
  Until then the user does likes in the app. Hiding a comment:
  `POST /<comment-id>?hide=true` (use only for clearly offensive comments).
- When: once a day with the daily cycle for older posts, but see "First hours first" below.

## First hours first (user rule, 2026-12-12): the most important part of this guide
Replying to the FIRST comments on the NEWEST video matters most: the first hours decide how far Instagram pushes a
Reel, and replies there double the comment count and pull people back into the thread. So, after every new post
(trials and follower post):
- Reply to every new comment on the new video in rounds (how many: last section, user rule 2026-12-29; send_later), then
  in the daily round.
- The newest video always comes first; older posts only when the new one is done.

## How many comments to answer (user rule, 2026-12-29; replaces the "every comment, 4 rounds" plan)
- **0-2 h after posting: all of them** (rounds at ~30 min, 1 h, 2 h). Still skip crude, offensive and spam ones.
- **2-5 h: some**, about 1 in 3: questions, funny ones, own ideas and long ones first; leave plain "A" / "B" / "both" alone.
- **The next day: some more**, one round, same choice. After that, stop.

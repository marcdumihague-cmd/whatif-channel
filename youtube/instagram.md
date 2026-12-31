# Instagram channel (the user's former lion account, turned into the What If channel, 2026-11-30)

Profile picture: `video/out/avatar.png` (re-render: `npx remotion still src/index.ts Avatar out/avatar.png`, in
`video/`; source `video/src/brand/Avatar.tsx`). You, wide-eyed, under a glowing "?", WHAT IF? at the bottom;
checked as a small circle.

Name: **What If** (the display name is searchable on Instagram, so it carries the niche word).
Username idea: `@whatif.animated` (or `@whatifstories.daily` if taken). The user changes these in the app.

Bio (150 characters max):
> What would YOU do? 🤔
> Animated "what if" stories 🎬
> New one every week
> Full videos on YouTube 👇

Link: the YouTube channel.

Posting: Reels go out through vidIQ (`vidiq_instagram_publish_reel`) only after the user approves the exact
video and caption each time. Needs the account switched to a Professional (Creator) account and connected
through vidIQ's Instagram sign-in. Claude never handles the password.

Posting order: the standalone Shorts first (they stand on their own): lies, looks, memory-short.

## Connected (2026-12-03)

Meta app "What If Poster" (Instagram API, Unified login, business portfolio "ciencia.util"). The token (an EAA
Facebook-login token) is a network secret for graph.facebook.com on the whatif-channel environment; never in
the repo or chat. Instagram account: lockedin.animatedstories (formerly lion.42875907; renamed by the user 2026-12-04, the API account id is unchanged), IG user id 17841432027796042 (0 followers, 0 posts at connect).
Token permissions: instagram_basic, instagram_content_publish, instagram_manage_comments, instagram_manage_messages
+ instagram_manage_insights (added 2026-12-03 via the Unified-login configuration; stats work). Publishing limit: 100 posts / 24 h. Token lasts ~60 days
(made 2026-12-03, renew by ~2027-01-30).
Check: `curl -s "https://graph.facebook.com/v23.0/17841432027796042?fields=username,media_count,followers_count"`
Posting: `scripts/ig-post.sh <video> <name> "<caption>"` (public copy on the `media` branch, then video_url). Log: `youtube/instagram-posts.md`.

## misterwhatif (2026-12-04)
- Username **misterwhatif12**, IG user id 17841449535215632; added as Instagram Tester on "What If Poster" (Unified-login setup page lists both accounts).
- Tokens from that page are per account: the token on `whatif-channel` is lockedin.animatedstories'. **Since 2026-12-04 misterwhatif12 has its own token, a network secret for graph.facebook.com on session 3's `whatif-main` environment** (insights + posting). The API gives views, reach, avg watch time, likes, comments, saves, shares, reposts and (tested 2026-12-29) the SKIP RATE (`reels_skip_rate`; `scripts/reel-stats.py`); NOT the retention curve (user screenshots), and no follow counts under 100 followers.
- Its PUBLIC numbers work with the saved token via business discovery (likes, comments, followers, posts; no views):
  `curl -sg "https://graph.facebook.com/v23.0/17841432027796042?fields=business_discovery.username(misterwhatif12){followers_count,media_count,media.limit(10){caption,like_count,comments_count,timestamp,permalink}}"`
- Posting to misterwhatif12: **allowed for session 3 since 2026-12-04 (user gave the token "so that you can post and view insights")**, same frequency rule as below; log in `youtube/misterwhatif-posts.md`. Sessions 1 and 2 never post there. Note: curl needs `-g` for these `{...}` field queries (brace globbing).

## Profile, misterwhatif12 (2026-12-04, session 3)
API check: bio was EMPTY, name field "misterwhatif", link = the YouTube channel. Visitors arrive from a $100 series
part (the only Reels getting comments), so the bio sells the vote, with searched words up front. Never one series in it (user, 2026-12-30): it stays true for every future series.
- Name field (30 max, searchable): **What If | Animated Stories** (26). "animated" + "stories" are the niche words
  (`research/hashtags-crush-stories-2026-12-04.md`: #animation, #storytime lead).
- Bio, new (asked for by the user 2026-12-31, given to them to paste, 114 of 150 characters; until then the old one is live: "Animated POV stories / YOU vote what happens next 👇"):
  > Everyone laughs at you. Then they find out. 🤫
  > Animated stories: YOU pick what happens next.
  > Follow + vote A or B 👇
  Why: line 1 is the feeling every one of our series shares (true for all, no plot); line 2 keeps the searched words and what makes us different; line 3 asks for the follow (goal: 200).
- **YouTube channel description (same day; no votes on YouTube, so "What would you do?"):**
  > What if it happened to you? Animated stories where YOU are the main character: everyone laughs at you, nobody knows your secret, and then it all turns around.
  >
  > Bullies, money, family, friends and choices you can't take back.
  >
  > Every story comes in parts. Subscribe so you don't miss how it ends, and tell me in the comments: what would you do?
- Pin: $100 Part 1, Part 2, then the best standalone (laugh, most views).
- Link: keep the YouTube channel. The older bio at the top of this file is superseded.

## Vote comments (user OK 2026-12-05)
Claude posts the A and B options as two separate comments right after each series part goes up:
`curl -s -X POST "https://graph.facebook.com/v23.0/<media-id>/comments" --data-urlencode "message=A = ..."` (works with
misterwhatif12's token). From Part 3 on only: the user had already posted Part 2's options; two duplicates posted there by mistake were deleted (DELETE /{comment-id} works). Pinning is done in the app, if at all.

## Posting time, misterwhatif12 (Claude's call, user delegated it 2026-12-04)
**~18:30 UTC (19:30 Spain in winter), every series part.** Why: (1) both series parts went up ~18:30 UTC and they are
our best Reels (Part 1 1,620 views in 25 h; Part 2 2,217 in its first 5 h); (2) the same slot every day trains
returning viewers (series rhythm); (3) a 24 h vote window, so the pinned A/B comments settle before the next part;
(4) it lands in the European evening and the US afternoon/after-school window (timing studies:
`research/upload-timing-2026-11-13.md`, weekday afternoons ET). Re-check once the account has 100 followers: the
`online_followers` insight then shows when OUR followers are on. Vote check + final render ~2 h before.

## Posting frequency (user rule, 2026-12-04)
Post as many Reels as wanted on lockedin.animatedstories, but only once the previous Reel has stopped getting views
for a few hours (insights `views` flat across checks hours apart) and it is clear it won't get much more. If it is
still climbing, or it's unclear, ask the user first. Log each check's numbers in `youtube/instagram-posts.md`.

## What the Instagram connection shows (tested on ghost, 2026-12-29)
- Per Reel, yes: views, reach, likes, comments, shares, saves, reposts, average watch time, total watch time, skip rate (`reels_skip_rate`).
- Per account per day, yes: views and reach by follower/non-follower, follows/unfollows, profile visits, reposts; follower age, gender, country.
- Per Reel, no (ask the user for a screenshot): the retention curve, follower/non-follower split, traffic sources, audience, follows and profile visits from one Reel. `online_followers` comes back empty.
- YouTube and TikTok: no private statistics at all.

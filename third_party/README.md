# Third-party skills

Copied unmodified into `.claude/skills/` so every Claude Code session on this repo has them, with
nothing to install. To update one, re-copy from its repo and change the commit here.

| Skills | Source | Commit | Licence |
|--------|--------|--------|---------|
| `yt-*` (11) | https://github.com/Jakeschincariol/youtube-agent-skill | a2feb2104981a375ffd4f87ee04f4f5344ac43c6 | MIT, `youtube-agent-skill/LICENSE` |
| `ig-*` (13) | https://github.com/Jakeschincariol/instagram-agent-skill | d03c56bb598be770c60b201f94237e5d1a4268a6 | MIT, `instagram-agent-skill/LICENSE` |
| `ponytail*` (6) + `.claude/rules/ponytail.md` (its AGENTS.md) | https://github.com/DietrichGebert/ponytail | 96608e078b2d5ea607c5c3b8b5a54d1c1fba6846 | MIT, `ponytail/LICENSE` |
| `headroom` | https://github.com/headroomlabs-ai/headroom | 3c66c91eea3ad8cf77d7d66abe484cee876271eb | Apache-2.0, `headroom/LICENSE` + `headroom/NOTICE` |
| `graphify` (`SKILL.md` = its `graphify/skill.md`, `references/` = its `graphify/skills/claude/references/`) | https://github.com/safishamsi/graphify | 480b61ed91cbc08177dc2c60caa9ffd6c9b95749 (v0.9.111) | Apache-2.0 (older parts MIT), `graphify/LICENSE` + `graphify/LICENSE-MIT` + `graphify/NOTICE` |
| `caveman`, `ultracave`, `megacave` (each skill's `SKILL.md`) | https://github.com/JuliusBrussee/caveman | 9b243662ff98d392bc0a95b865a554583d71be75 (v4.1.0) | Apache-2.0 (MIT before 3.0.0), `caveman/LICENSE` + `caveman/LICENSE-MIT` + `caveman/NOTICE` + `caveman/LICENSING.md` |
| `eyes` (its `skills/eyes/SKILL.md`; section 0 changed to use `scripts/setup.sh` + a public-repo note) | https://github.com/moritzkremb/claude-eyes | a5409613b2bfba96147efbebb6c92b400fe305c8 (v0.2.0) | MIT, `claude-eyes/LICENSE` |
| `find-skills` | https://github.com/vercel-labs/skills (`skills/find-skills/`) | d39719a60cc463f507bec94c362b15b2bdd08a4e | MIT, `find-skills/LICENSE` |

Not included: Ponytail's hooks and cost band (they need the full plugin install:
`/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail`), and
the Headroom CLI itself (see `scripts/install-headroom.sh`).
Graphify's Python tool is not included either: the skill installs it on first use
(`uv tool install graphifyy` or `pip install graphifyy`), and writes its results to `graphify-out/`
(gitignored here). Its optional hooks and `CLAUDE.md` section (`graphify claude install`) are not set up.
Caveman's other 19 skills, its hooks (always-on mode, mode tracking), CLI, proxy and `caveman-compress` are
not included: only the reply-style skill and its two aliases (`/caveman ultra`, `/caveman wenyan`).
Full install: `/plugin marketplace add JuliusBrussee/caveman` then `/plugin install caveman@caveman`.

## earshot (installed by `scripts/setup.sh`, not vendored)

- Source: https://github.com/Leonxlnx/earshot, commit `7a7f7c5c70d4a763a1eca4b3666af7c77e313f97` (reviewed 2026-12-04, read-only, nothing unsafe found).
- Licence: MIT. Sounds are rendered by code; its recorded sources are public domain and credited upstream.
- Use: `.venv-qwen/bin/earshot make "<sound>" -o file.wav`. Low-pass bright sounds (clicks, splashes) before mixing: the no-high-pitch rule.

## claude-eyes CLI (installed by `scripts/setup.sh`, skill vendored above)

- Reviewed 2026-12-17 (read-only): runs locally, uploads nothing unless `--transcriber elevenlabs` is chosen; downloads
  videos with yt-dlp and the whisper model from huggingface.co. Installed with `uv tool install` pinned to the commit above.
- whisper.cpp is built from https://github.com/ggml-org/whisper.cpp at commit `c331e9ca30b539cb5104150cabd654b6d6cd011c` (static `whisper-cli` into `~/.local/bin`), model
  `base.en` (~140 MB; the 570 MB large model is too slow on CPU).

## find-skills (added 2026-12-31 at the user's request)

- Reviewed the same day: one text file, no code, no hidden characters; it tells Claude to ask before every install.
- It uses the `skills` CLI from npm, which sends usage data: run it as `DISABLE_TELEMETRY=1 npx -y skills find <words>`, with general words only
  (no names or project details). Its search needs the host `skills.sh` (allowed on `whatif-ghost` since 2027-01-01) and, in a cloud session, `NODE_USE_ENV_PROXY=1` in front of `npx`.
- A skill it finds is somebody else's text: read it first, ask the user, then copy it here with its commit and licence like the others.

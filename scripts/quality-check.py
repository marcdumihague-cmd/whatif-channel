#!/usr/bin/env python3
"""The scorecard for youtube/quality-check.md (user rule, 2026-12-30: no video is posted without a pass).
  quality-check.py new <name> reel|short|long      make episodes/<name>/quality.md with every question that fits
  quality-check.py look <name> <video.mp4>         big pictures of every second + empty LOOK and BODY rows to fill in (F10, F11)
  quality-check.py check <name> <stage 1-7>        are all answers up to this stage there and good?
  quality-check.py check <name> <video.mp4>        everything + measures the file; writes the verdict
  quality-check.py gate <name> <video.mp4>         exit 1 unless exactly this file has a PASS (scripts/ig-post.sh calls it)
  quality-check.py mistakes                        which questions our videos failed most often (read before a new video)
  quality-check.py selftest
"""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
Q = re.compile(r"^- \*\*([A-Z]\d\d)( ★)?((?: \[\w+\])*)\*\* (.+)")
VERDICT = re.compile(r"^VERDICT:.*\n?", re.M)


def questions(kind=None):
    out, stage = {}, 0
    for line in (ROOT / "youtube/quality-check.md").read_text().splitlines():
        if h := re.match(r"## (\d)", line):
            stage = int(h[1])
        elif m := Q.match(line):
            kinds = re.findall(r"\[(\w+)\]", m[3])
            if kind is None or not kinds or kind in kinds:
                out[m[1]] = (stage, bool(m[2]), m[4])
    return out


def judge(text, qs, upto=7):
    """Problems in a scorecard: missing answers, thin proof, a no on a knock-out question."""
    ans = {m[1]: (m[2].strip().lower(), m[3].strip()) for m in re.finditer(r"^([A-Z]\d\d)★? \|([^|]*)\|(.*)$", text, re.M)}
    bad = []
    for q, (stage, star, _) in qs.items():
        if stage > upto:
            continue
        a, proof = ans.get(q, ("", ""))
        if q[0] == "G":
            if not re.fullmatch(r"\d+", a) or not 1 <= int(a) <= 10: bad.append(f"{q}: needs a grade 1-10")
            elif int(a) < 7: bad.append(f"{q}: grade {a}, fix it first")
            if len(proof) < 15: bad.append(f"{q}: say where it is weakest (second + what)")
            continue
        if a not in ("yes", "fixed", "n/a", "no"): bad.append(f"{q}: not answered")
        elif star and a == "no": bad.append(f"{q}: a no on a knock-out question")
        elif star and a == "n/a" and "n/a only" not in qs[q][2] and ": n/a" not in qs[q][2]: bad.append(f"{q}: a knock-out question can't be n/a")
        elif len(proof) < 15: bad.append(f"{q}: no real proof given")
    return bad


def run(*c):
    return subprocess.run(c, capture_output=True, text=True)


def fingerprint(f):  # the pictures and sound themselves, so a plain re-wrap (to-ghost.sh) still counts as the same file
    return run("ffmpeg", "-v", "error", "-i", str(f), "-map", "0:v", "-map", "0:a", "-c", "copy", "-f", "md5", "-").stdout.strip()[-32:]


def words_at(name, t):
    f = ROOT / "video/public" / name / "timeline.json"
    for l in json.loads(f.read_text())["lines"] if f.exists() else []:
        if l["start"] - 0.05 <= t <= l["end"] + 0.1:
            w, at = l["text"].split(), l.get("at") or []
            i = sum(a <= t for a in at) or 1
            return " ".join(w[max(0, i - 3):i + 2]) if at else l["text"][:40]
    return "(no voice)"


def big_pictures(name, kind, card, f):
    """8 big pictures a page (F10): 1 a second (long: 1 per 5 s), 2 a second in the last 12; rows for what is really SEEN."""
    dur = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)).stdout)
    end = max(0, int(dur) - 12)
    ts = [float(t) for t in range(0, end, 5 if kind == "long" else 1)] + [end + k / 2 for k in range(int((dur - end) * 2)) if end + k / 2 < dur - 0.05]
    out = ROOT / "video/out/look" / name
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.png"): old.unlink()
    size = "960:-2" if kind == "long" else "460:-2"
    with ThreadPoolExecutor(4) as pool: list(pool.map(lambda it: run("ffmpeg", "-v", "error", "-y", "-ss", str(it[1]), "-i", str(f), "-frames:v", "1", "-vf", f"scale={size}", str(out / f"f{it[0]:03}.png")), enumerate(ts)))
    run("ffmpeg", "-v", "error", "-y", "-i", str(out / "f%03d.png"), "-vf", f"tile={'2x2' if kind == 'long' else '4x2'}:padding=8", str(out / "page%02d.png"))
    for old in out.glob("f*.png"): old.unlink()
    rows = [f"LOOKED AT [{fingerprint(f)}]", "<!-- time | words then | what I SEE (who, hands, objects on the body, faces) | ok or what is wrong -->"]
    rows += [f"LOOK {t:.1f} | {words_at(name, t)} |  | " for t in ts]
    rows += ["<!-- BODY time | head | arms and hands: where, and WHY there | back, legs, what carries the weight | ok or WRONG ...; no person in it: write that in all three -->"] + [f"BODY {t:.1f} |  |  |  | " for t in sorted({*ts[::2], ts[-1]})]
    text = re.sub(r"^(LOOKED AT|LOOK |BODY |<!-- BODY|<!-- time \|).*\n?", "", card.read_text(), flags=re.M)
    m = VERDICT.search(text); verdict = m[0] if m else ""
    card.write_text(VERDICT.sub("", text).rstrip("\n") + "\n\n" + "\n".join(rows) + "\n" + verdict)
    print(f"{len(ts)} rows in {card.name}; pages (left to right, top to bottom, in the order of the rows):", *sorted(out.glob("page*.png")), sep="\n")


def looked(text, print_):
    """F10: every row says what is seen, for exactly this file."""
    m = re.search(r"^LOOKED AT \[(\w{32})\]", text, re.M)
    if not m: return ["F10: no LOOK list: quality-check.py look <name> <video.mp4>"]
    if m[1] != print_: return ["F10: the LOOK list is of another file: run look again"]
    rows = re.findall(r"^LOOK ([\d.]+) \|[^|]*\|([^|]*)\|(.*)$", text, re.M)
    bad = [t for t, seen, ok in rows if len(seen.strip()) < 25 or not ok.strip()]
    seen = [r[1].strip() for r in rows]
    out = [f"F10: nothing real written at {', '.join(bad[:8])} s ({len(bad)} rows)"] if bad else []
    if wrong := [t for t, _, ok in rows if ok.strip().lower().startswith("wrong")]: out.append(f"F10: still wrong at {', '.join(wrong)} s")
    if copies := {x for x in seen if x and seen.count(x) > 2}: out.append(f"F10: the same words for more than 2 pictures: {copies.pop()[:50]}")
    body = [(r[0], [c.strip() for c in r[1].split("|")]) for r in re.findall(r"^BODY ([\d.]+) \|(.*)$", text, re.M)]  # F11
    if not body: out.append("F11: no BODY list: run look again")
    if empty := [t for t, c in body if len(c) != 4 or min(map(len, c[:3])) < 8 or not c[3]]: out.append(f"F11: BODY not written at {', '.join(empty[:8])} s ({len(empty)} rows)")
    if wrong := [t for t, c in body if c[-1].lower().startswith("wrong")]: out.append(f"F11: a body is still wrong at {', '.join(wrong)} s")
    return out


def measure(name, kind, f):
    """(problems that block, things to look at)"""
    bad, look = [], []
    p = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(f)).stdout or "{}")
    v = next((s for s in p.get("streams", []) if s["codec_type"] == "video"), None)
    if not v or not any(s["codec_type"] == "audio" for s in p["streams"]):
        return ["the file has no picture or no sound"], []
    dur, size = float(p["format"]["duration"]), (v["width"], v["height"])
    if (size[0] > size[1]) != (kind == "long"): bad.append(f"wrong shape for a {kind}: {size}")
    if min(size) < 1080: bad.append(f"too small: {size}")
    if kind != "long" and not 38 <= dur <= 65: look.append(f"length {dur:.1f} s (S23: 45-60 s)")
    err = run("ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-vf", "scale=270:-2,blackdetect=d=0.3,freezedetect=n=0.0005:d=1.2", "-af", "ebur128", "-f", "null", "-").stderr
    loud = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", err)[-1])
    if not -17 <= loud <= -13: bad.append(f"loudness {loud} LUFS (wanted -17 to -13)")
    for t in re.findall(r"black_start:([\d.]+)", err): bad.append(f"black picture at {float(t):.1f} s")
    for t in re.findall(r"freeze_start: ([\d.]+)", err): look.append(f"nothing moves from {float(t):.1f} s (P22)")
    pub, ep = ROOT / "video/public" / name, ROOT / "episodes" / name
    info = [f"{dur:.1f} s, {size[0]}x{size[1]}, {loud} LUFS"]
    if (pub / "timeline.json").exists():
        L = json.loads((pub / "timeline.json").read_text())["lines"]
        words = sum(len(l["text"].split()) for l in L); end = L[-1]["end"]
        if not -0.2 <= dur - end <= 6: bad.append(f"the voice ends at {end:.1f} s, the film at {dur:.1f} s: old render?")
        if not any(l.get("at") for l in L): bad.append("captions not timed on the voice: run tts/wordtimes.py, then render again (F03)")
        first = L[0]["start"] + (L[0].get("at") or [0])[0]
        if first > 0.3: bad.append(f"first word at {first:.2f} s (V03)")
        gaps = [(a["end"], b["start"]) for a, b in zip(L, L[1:]) if b["start"] - a["end"] > 1.2]
        if kind != "long" and gaps: look.append(f"silences over 1.2 s at {[round(g[0], 1) for g in gaps]}: on purpose?")
        info.append(f"{len(L)} lines, {words / end * 60:.0f} words a minute, first word at {first:.2f} s, last line {end - L[-1]['start']:.1f} s")
        text = " ".join(l["text"] for l in L)
        sys.path.insert(0, str(ROOT / "tts"))
        from letters import letters_ok
        if not letters_ok(L[-1]["text"], ""):  # a vote: listen to the finished file
            heard = run(str(ROOT / ".venv-qwen/bin/python"), str(ROOT / "scripts/hear.py"), str(f)).stdout.strip()
            if not letters_ok(L[-1]["text"], heard): bad.append(f"the A or the B is not said at the end (V01): ...{heard[-90:]}")
        for b in (r"that's real", r"this morning", r"\bimagine if", r"real fact"):
            if re.search(b, text, re.I): bad.append(f"forbidden words: {b}")
        if kind != "reel" and re.search(r"\bvot(e|ed|es)\b|comments? decide|A or B\?|option A", text, re.I): bad.append("a YouTube cut talks about voting (S30)")
        # the same sentences in another episode? cuts of one series share some, a new story shares none
        mine = {l["text"] for l in L if len(l["text"].split()) > 4}
        for s in (ROOT / "episodes").glob("*/script.json"):
            if s.parent.name == name: continue
            try: other = {l.get("text") for l in json.loads(s.read_text())["lines"]}
            except (ValueError, KeyError, TypeError, AttributeError): continue
            if mine and len(mine & other) >= 0.4 * len(mine): look.append(f"{len(mine & other)} of {len(mine)} longer lines are also in {s.parent.name} (F08)")
        if (pub / "lips.json").exists() and "vis" not in json.loads((pub / "lips.json").read_text()): look.append("lips.json without tts/visemes.py (F03)")
    else:
        look.append("no timeline.json here: words, first word and copies not measured")
    pk = ep / "packaging.md"
    if pk.exists():
        for b in re.findall(r"^```\n(.*?)^```", pk.read_text(), re.M | re.S)[:1]:
            tags = re.findall(r"#\w+", b)
            if len(tags) != 3 or "#pov" in tags: bad.append(f"first caption block has {len(tags)} hashtags: {tags} (K02)")
    else: bad.append("no packaging.md")
    return bad, look + ["measured: " + "; ".join(info)]


def mistakes():
    qs, hits = questions(), {}
    cards = [c for c in sorted((ROOT / "episodes").glob("*/quality.md")) if re.search(r"^[A-Z]\d\d★? \| *\w", c.read_text(), re.M)]
    for c in cards:
        for q, _, why in re.findall(r"^([A-Z]\d\d)★? \| *(fixed|no|[1-6]) *\|(.*)$", c.read_text(), re.M):
            hits.setdefault(q, []).append(f"{c.parent.name}: {why.strip()}")
    print(f"{len(cards)} answered checks")
    for q, h in sorted(hits.items(), key=lambda x: -len(x[1])):
        print(f"{len(h)}x {q} {qs[q][2][:90] if q in qs else '(question removed)'}\n    " + "\n    ".join(x[:160] for x in h[-3:]))


def main(a):
    if a[:1] == ["selftest"]: return selftest()
    if a[:1] == ["mistakes"]: return mistakes()
    if len(a) < 3 or a[0] not in ("new", "look", "check", "gate"): sys.exit(__doc__)
    cmd, name, arg = a[:3]
    card = ROOT / "episodes" / name / "quality.md"
    if cmd == "new":
        if arg not in ("reel", "short", "long"): sys.exit("kind: reel, short or long")
        if card.exists(): sys.exit(f"{card} exists already")
        rows, last = [f"# Quality check: {name}", f"KIND: {arg}", "Answer: yes / fixed / n/a / no (G: 1-10) | proof. Rules: youtube/quality-check.md"], 0
        for q, (stage, star, text) in questions(arg).items():
            if stage != last: rows.append(f"\n## Stage {stage}"); last = stage
            rows += [f"<!-- {text[:150]} -->", f"{q}{'★' if star else ''} |  | "]
        card.parent.mkdir(parents=True, exist_ok=True); card.write_text("\n".join(rows) + "\n")
        return print(f"{card}: {len(questions(arg))} questions")
    if not card.exists(): sys.exit(f"NO QUALITY CHECK for {name}: python3 scripts/quality-check.py new {name} reel")
    text = card.read_text(); kind = re.search(r"^KIND: (\w+)", text, re.M)[1]
    if cmd == "look": return big_pictures(name, kind, card, Path(arg))
    if cmd == "gate":
        ok = re.search(r"^VERDICT: PASS .*\[(\w{32})\]", text, re.M)
        if not ok: sys.exit(f"{name} has no PASS in {card}")
        if ok[1] != fingerprint(arg): sys.exit(f"{name}: this file is not the one that passed; check it again")
        if bad := judge(text, questions(kind)) + looked(text, ok[1]): sys.exit(f"{name}: questions added after its PASS are open: " + "; ".join(bad))
        return print(f"quality check ok: {name}")
    if arg.isdigit():
        bad, look = judge(text, questions(kind), int(arg)), []
    else:
        if not Path(arg).is_file(): sys.exit(f"no such video: {arg}")
        bad = judge(text, questions(kind)); b2, look = measure(name, kind, Path(arg)); bad += b2 + looked(text, fingerprint(arg))
        day = run("date", "-u", "+%F %H:%M UTC").stdout.strip()
        v = f"VERDICT: PASS {day} [{fingerprint(arg)}]" if not bad else f"VERDICT: NOT YET {day}, {len(bad)} open"
        card.write_text(VERDICT.sub("", text).rstrip("\n") + f"\n{v}\n")
    print("\n".join(["LOOK: " + x for x in look] + ["OPEN: " + x for x in bad]) or "nothing open")
    print("PASS" if not bad else f"NOT YET: {len(bad)} open"); sys.exit(bool(bad))


def selftest():
    qs = {"S01": (2, True, "x"), "S02": (2, False, "x"), "S15": (2, True, "No reveal: n/a."), "G01": (7, True, "x")}
    good = "S01★ | yes | line 1 at 0.0 s is a shout\nS02 | n/a | there is no setup at all\nS15★ | n/a | no reveal in this part yet\nG01★ | 8 | weakest at 2.1 s, calm\n"
    assert judge(good, qs) == []
    assert judge("", qs, 2) == ["S01: not answered", "S02: not answered", "S15: not answered"]
    assert any("knock-out" in b for b in judge(good.replace("S01★ | yes", "S01★ | no"), qs))
    assert any("knock-out" in b for b in judge(good.replace("S01★ | yes", "S01★ | n/a"), qs))
    assert any("proof" in b for b in judge(good.replace("line 1 at 0.0 s is a shout", "looks good"), qs))
    assert any("grade 6" in b for b in judge(good.replace("| 8 |", "| 6 |"), qs))
    a, b = "LOOKED AT [" + "a" * 32 + "]\n", "LOOK 0.0 | you | Ivy, hand on the bed, her eyes wide open | ok\nBODY 0.0 | bent to him | left on the bed, she leans on it | sits on the chair | ok\n"
    assert looked(a + b, "a" * 32) == [] and looked(b, "a" * 32) and looked(a + b, "b" * 32)
    assert looked(a + b.replace("chair | ok", "chair | WRONG arm in the air"), "a" * 32) and looked(a + b.replace("sits on the chair", ""), "a" * 32) and looked(a + b.split("BODY")[0], "a" * 32)
    assert looked(a + b.replace("| ok", "| WRONG heart too low"), "a" * 32) and looked(a + b.replace("Ivy, hand on the bed, her eyes wide open", "fine"), "a" * 32) and looked(a + b * 3, "a" * 32)
    all_q = questions(); ids = re.findall(r"^- \*\*([A-Z]\d\d)", (ROOT / "youtube/quality-check.md").read_text(), re.M)
    assert len(ids) == len(all_q) > 90, "a question is written in a form the script can't read, or an ID is used twice"
    assert not re.search(r"^(<{7}|>{7}) ", (ROOT / "youtube/quality-check.md").read_text(), re.M), "merge conflict left in the checklist"
    assert "L01" in questions("long") and "L01" not in questions("reel") and "S27" not in questions("short")
    print("selftest ok:", len(all_q), "questions;", {k: len(questions(k)) for k in ("reel", "short", "long")})


if __name__ == "__main__":
    main(sys.argv[1:])

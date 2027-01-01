"""Mix an episode: voice + a generated ambient music bed + generated phone/knock sounds.

    .venv-qwen/bin/python tts/mix.py one-minute|dreams|watched|except|secretly|stoptime|twice|million|fixit|memory|lies|looks|memshort

Reads video/public/<name>/voice.wav and timeline.json, writes video/public/<name>/mix.wav.
Every sound is synthesised here or rendered by earshot's code (`es()`; MIT, no audio files: nothing to license). Cue times mirror the
animation (video/src/om, video/src/dr), so change both together.
"""
import json, sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.ndimage import maximum_filter1d, uniform_filter1d

ROOT = Path(__file__).resolve().parent.parent
name = sys.argv[1]
pub = ROOT / "video/public" / name
voice, SR = sf.read(pub / "voice.wav", dtype="float32")
L = json.loads((pub / "timeline.json").read_text())["lines"]
def talk_db(v, l):  # how loud a line is, pauses not counted
    a, b, k = int(l["start"] * SR), int(l["end"] * SR), SR // 20
    fr = np.array([np.sqrt(np.mean(v[j:j + k] ** 2)) for j in range(a, max(a + 1, b - k), k)])
    return 20 * np.log10(np.sqrt(np.mean(fr[fr > fr.max() * 0.1] ** 2)))


def level_lines(v):  # every line equally loud, the FIRST line 4 dB louder than all the rest (user rule, 2026-12-28)
    v = v.copy()
    for i, l in enumerate(L):
        if not l["text"]:  # the silent hold under an end screen
            continue
        a, b = int(l["start"] * SR), int(l["end"] * SR)
        for _ in range(2):  # the limiter takes a little off, so level twice
            v[a:b] = limit(v[a:b] * min(4, 10 ** (((-13 if i == 0 else -17) - talk_db(v, l)) / 20)), 0.9)
    return v


def limit(x, top):  # soft-edged peak limiter: loud without crackling
    env_ = maximum_filter1d(np.abs(x), int(0.01 * SR))
    return (x * uniform_filter1d(np.minimum(1, top / np.maximum(env_, 1e-6)), int(0.005 * SR))).astype(np.float32)


MIXED = name.endswith("full") and name != "ownfull"  # these long cuts' voice.wav already holds the parts' mixed sound
if not MIXED:
    voice = level_lines(voice)
    sf.write(pub / "voice-level.wav", voice, SR)  # scripts/hf-check.py compares the mix with this
n = len(voice)
rng = np.random.default_rng(7)
first = lambda scene: next(i for i, l in enumerate(L) if l["scene"] == scene)
S = lambda i: L[i]["start"]
E = lambda i: L[i]["end"]
sec = lambda d: np.arange(int(d * SR)) / SR



def es(sound, seed=1, **kw):  # one sound from earshot (rendered by code, MIT); everything is low-passed at 2 kHz below
    import subprocess, tempfile
    out = Path(tempfile.mkdtemp()) / "s.wav"
    args = [str(ROOT / ".venv-qwen/bin/earshot"), "make", sound.split("/")[0], "--sound", sound, "--seed", str(seed), "-o", str(out)]
    for k, v in kw.items():
        args += [f"--{k}", str(v)]
    subprocess.run(args, check=True, capture_output=True)
    x, sr = sf.read(out, dtype="float32")
    x = x.mean(1) if x.ndim > 1 else x
    from scipy.signal import resample_poly
    return resample_poly(x, SR, sr).astype(np.float32) if sr != SR else x


def env(x, attack=0.005, release=0.1):
    t = np.arange(len(x)) / SR
    return x * np.minimum(1, t / max(attack, 1e-4)) * np.exp(-t / max(release, 1e-4))


def place(buf, clip, at, gain):
    i = int(at * SR)
    if i >= len(buf) or i + len(clip) <= 0:
        return
    clip = clip / (np.max(np.abs(clip)) or 1)  # gain is then the sound's peak level
    j = min(len(buf), i + len(clip))
    buf[max(0, i):j] += gain * clip[max(0, -i):j - i]


# ---------- sounds ----------
def click():
    return env(rng.normal(0, 1, int(0.03 * SR)) * 0.6 + np.sin(2 * np.pi * 1800 * sec(0.03)) * 0.4, 0.001, 0.008)

def knock():
    t = sec(0.18)
    return env(np.sin(2 * np.pi * 150 * t) + 0.4 * np.sin(2 * np.pi * 310 * t) + 0.3 * rng.normal(0, 1, len(t)), 0.001, 0.045)

def ringback(d=1.8):  # US ringback tone
    t = sec(d)
    return np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.05) * 0.5 * (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t))

def bell(d=1.4):  # old phone bell: two tones hammered at 20 Hz
    t = sec(d)
    hammer = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 20 * t))
    tone = np.sin(2 * np.pi * 1050 * t) + 0.7 * np.sin(2 * np.pi * 1380 * t) + 0.3 * np.sin(2 * np.pi * 2700 * t)
    return tone * hammer * np.minimum(1, (d - t) / 0.1) * 0.5

def rotary(digits=(3, 0, 7)):
    out = []
    for d in digits:
        out += [click(), np.zeros(int(0.07 * SR))] * (d or 10)
        out.append(np.zeros(int(0.35 * SR)))
    return np.concatenate(out)

def smash():
    t = sec(0.6)
    return env(rng.normal(0, 1, len(t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 3100 * t)), 0.002, 0.12)

def whoosh(d=1.4):  # soft air: low-passed noise that swells and fades
    t = sec(d)
    x = np.cumsum(rng.normal(0, 1, len(t))); x -= np.convolve(x, np.ones(400) / 400, mode="same")
    return x * np.sin(np.pi * t / d) ** 2

def thump():  # a low, soft heartbeat-like knock
    t = sec(0.25)
    return env(np.sin(2 * np.pi * 70 * t) + 0.3 * np.sin(2 * np.pi * 110 * t), 0.004, 0.07)

def hum(d):  # a low engine drone: two sines with a slow wobble
    t = sec(d)
    x = np.sin(2 * np.pi * 82 * t + 0.4 * np.sin(2 * np.pi * 0.5 * t)) + 0.5 * np.sin(2 * np.pi * 164 * t)
    return x * np.minimum(1, t / 1.0) * np.minimum(1, (d - t) / 1.0)

def flyby(d):  # a plane passing: low-passed noise that swells and fades
    return whoosh(d)

# ---------- the hype kit (user tip 2026-12-02): soft, low, never high-pitched ----------
def riser(d=1.6):  # metallic riser: inharmonic partials sweeping up with a crescendo, cut dead at the end
    t = sec(d); f = 65 * 2.5 ** (t / d)  # 65 -> 160 Hz (user 2026-12-03: lower and softer than the first 110 -> 330 Hz version)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.35 * np.sin(2.76 * ph) + 0.08 * np.sin(5.4 * ph) + 0.08 * rng.normal(0, 1, len(t))
    return x * (t / d) ** 2

def impact():  # impact hit: a deep boom that drops in pitch, plus a short low thud
    t = sec(1.2); f = 35 + 25 * np.exp(-t / 0.08)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.35)
    thud = np.convolve(rng.normal(0, 1, len(t)), np.ones(60) / 60, mode="same") * np.exp(-t / 0.04)
    return np.minimum(1, t / 0.003) * (boom + 0.6 * thud)

def swoosh(d=0.6):  # airy swoosh: band-limited noise that swells and fades, for scene changes
    t = sec(d); x = rng.normal(0, 1, len(t))
    x = np.convolve(x, np.ones(6) / 6, mode="same") - np.convolve(x, np.ones(60) / 60, mode="same")  # ~400-4000 Hz band; the 2 kHz low-pass below trims it
    return x * np.sin(np.pi * t / d) ** 3

def hype_kit():  # swoosh on every scene change; riser into and impact on every line marked "hit"
    for i in range(1, len(L)):
        if L[i]["scene"] != L[i - 1]["scene"]:
            place(sfx, swoosh(), (E(i - 1) + S(i)) / 2 - 0.3, 0.12)
    for i, l in enumerate(L):
        if l.get("hit"):
            place(sfx, riser(), S(i) - 1.6, 0.08)
            place(sfx, impact(), S(i), 0.3)


# ---------- upbeat bed (user 2026-12-03: the slow pad made videos "sleepy"): 116 bpm, four-on-the-floor kick,
# bouncing bass, plucked major-key chord stabs on the off-beats, a soft clap on 2 and 4. All low-passed (no highs).
def beat(total, bpm=116, prog=None):
    from scipy.signal import butter, sosfilt
    out = np.zeros(total, dtype=np.float32)
    b = 60 / bpm
    prog = prog or [[261.63, 329.63, 392.0], [196.0, 246.94, 293.66], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63]]  # C G Am F
    def put(clip, at):
        i = int(at * SR)
        if i < total:
            j = min(total, i + len(clip)); out[i:j] += clip[:j - i]
    t = sec(0.18); kick = np.sin(2 * np.pi * np.cumsum(45 + 75 * np.exp(-t / 0.03)) / SR) * np.exp(-t / 0.09)
    tc = sec(0.12); clap = np.convolve(rng.normal(0, 1, len(tc)), np.ones(8) / 8, mode="same") * np.exp(-tc / 0.03) * 0.35
    k = 0
    while k * b < total / SR:
        at, bar = k * b, (k // 4) % 4
        chord = prog[bar]
        put(kick * 0.9, at)
        if k % 2 == 1: put(clap, at)
        tb = sec(b / 2)  # bass: root an octave down, eighth notes, octave jump on the off-beat
        for h, f in enumerate([chord[0] / 2, chord[0]]):
            put(0.35 * np.sign(np.sin(2 * np.pi * f / 2 * tb)) * np.exp(-tb / 0.12), at + h * b / 2)
        ts = sec(0.25)  # chord stab on the off-beat
        put(sum(np.sin(2 * np.pi * f * ts) + 0.3 * np.sin(4 * np.pi * f * ts) for f in chord) / 3 * 0.45 * np.exp(-ts / 0.08), at + b / 2)
        k += 1
    out = sosfilt(butter(4, 2500, fs=SR, output="sos"), out).astype(np.float32)
    return out / (np.max(np.abs(out)) or 1)


# ---------- music bed: slow warm chords (Am F C G), sine pads with a gentle swell ----------
def pad(total):
    chords = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [261.63, 329.63, 392.0], [196.0, 246.94, 293.66]]
    bar = 6.0
    out = np.zeros(total, dtype=np.float32)
    t_all = np.arange(total) / SR
    for k in range(int(total / SR / bar) + 1):
        a, b = int(k * bar * SR), min(total, int((k + 1) * bar * SR + 1.5 * SR))
        if a >= total:
            break
        t = t_all[a:b] - k * bar
        shape = np.minimum(1, t / 1.5) * np.minimum(1, np.maximum(0, (bar + 1.5 - t) / 1.5))
        notes = chords[k % 4]
        x = sum(np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t + 0.3) for f in notes)
        x += 0.6 * np.sin(2 * np.pi * notes[0] / 2 * t)  # bass
        out[a:b] += (x * shape / 4).astype(np.float32)
    lfo = 0.85 + 0.15 * np.sin(2 * np.pi * 0.05 * t_all)
    return out * lfo


sfx = np.zeros(n, dtype=np.float32)
quiets = []  # (start, end) where the music drops low
if name == "one-minute":
    co = first("cold_open")
    gp = co + 2
    place(sfx, rotary(), 0.3, 0.25)
    place(sfx, ringback(), 3.2, 0.12)
    place(sfx, click(), S(gp) - 0.5, 0.5)
    place(sfx, click(), E(gp + 2) + 0.05, 0.7)
    # calls: pick-up click at the start, hang-up click at the end (same windows as the animation)
    calls = {
        "einstein": (S(first("einstein") + 1) - 0.5, E(first("einstein") + 4) + 0.2),
        "trader": (S(first("trader") + 1) - 0.4, E(first("trader") + 2) + 0.2),
        "sarah": (S(first("sarah") + 1) - 0.4, E(first("sarah") + 1) + 0.2),
        "harold": (S(first("harold") + 1) - 0.4, E(first("harold") + 4) + 0.2),
        "eddie": (S(first("eddie") + 1) - 0.4, E(first("eddie") + 3) + 0.2),
        "theo_call": (S(first("theo_call")) + 1, E(first("theo_call") + 1)),
    }
    for a, b in calls.values():
        place(sfx, click(), a, 0.5)
        place(sfx, click(), b, 0.6)
    g = first("grandma") + 4
    for i in range(3):
        place(sfx, knock(), S(g) + 0.6 + i * 0.45, 0.55)
    place(sfx, smash(), S(first("sarah") + 2) + 0.8, 0.35)
    lt = first("letter") + 2
    for i in range(3):
        place(sfx, knock(), S(lt) + 0.8 + i * 0.5, 0.55)
    bk = first("bookend")
    place(sfx, bell(), S(bk) + 0.2, 0.18)
    place(sfx, bell(), S(bk) + 2.2, 0.18)
    place(sfx, click(), S(bk + 1) - 0.2, 0.5)
    for i in range(3):
        place(sfx, knock(), S(bk + 1) + 2 + i * 0.55, 0.4)
    place(sfx, click(), S(bk + 2) + 0.3, 0.7)

    quiets = [(S(bk) - 0.5, E(bk + 2) + 1.0), (S(lt) - 0.2, E(lt + 1))]
elif name == "dreams":  # cues mirror video/src/dr/Episode.tsx
    at = lambda scene, k=0: first(scene) + k
    # soft, low sounds only (user rule: nothing high-pitched; see youtube/motion.md)
    place(sfx, whoosh(1.6), S(0) + 1.4, 0.2)  # Mom's ghost fades in
    place(sfx, flyby(4.0), S(at("dinner")), 0.3)
    place(sfx, whoosh(2.0), S(at("detective", 6)) + 0.6, 0.25)  # the motorbike jump
    c = at("choice")
    for x in np.arange(S(c + 1), S(c + 6) + 0.6, 1.0):
        place(sfx, thump(), x, 0.12)  # the countdown, a soft heartbeat
    place(sfx, thump(), S(c + 6) + 0.6, 0.4)  # the button
    place(sfx, whoosh(), S(c + 5) + (E(c + 5) - S(c + 5)) * 0.55, 0.16)
    place(sfx, flyby(6.0), S(at("flight")), 0.15)  # the small plane, distant
    place(sfx, whoosh(2.5), S(at("flight", 4)) + 2.0, 0.22)  # the ghost merges
    place(sfx, whoosh(), S(at("theo", 2)) - 0.2, 0.18)
    place(sfx, whoosh(2.0), S(at("tease")) + (E(at("tease")) - S(at("tease"))) * 0.5, 0.18)
    sc = at("sceptic")
    quiets = [(S(sc + 7) - 0.3, E(sc + 8) + 0.5), (S(c + 5), S(c + 6) + 1.0)]
elif name == "watched":  # cues mirror video/src/wt/Episode.tsx; soft and low only
    at = lambda scene, k=0: first(scene) + k
    D = lambda i: E(i) - S(i)
    for i in range(5):
        place(sfx, thump(), S(1) + 1.25 + i * 0.07, 0.35)  # the knives drop into the counter
    h = first("half")
    place(sfx, whoosh(1.0), S(h + 1) + 0.2, 0.2)
    place(sfx, thump(), S(h + 1) + 1.4, 0.6)  # the landing that isn't
    c = first("chess")
    for x in np.arange(S(c + 4), E(c + 7), 0.67):
        place(sfx, thump() * 0.5, x, 0.12)  # chess clock taps
    co = first("cost")
    burst = S(co + 1) + D(co + 1) * 0.75
    place(sfx, whoosh(4.0), burst, 0.3)  # the pipe lets go
    f = first("flight")
    land = S(f + 13) + D(f + 13) * 0.55
    place(sfx, hum(land - S(f) + 1.0), S(f), 0.1)  # the engine, low and steady
    place(sfx, thump(), S(f + 2), 0.35)  # Ray slumps
    place(sfx, thump(), land, 0.6)
    place(sfx, whoosh(2.0), land, 0.25)
    k = at("tease", 2)
    for i in range(3):
        place(sfx, knock(), S(k) + 0.3 + i * 0.35, 0.45)
    quiets = [(S(f + 10), land + 0.5)]
elif name == "except":  # cues mirror video/src/ex/Episode.tsx; soft and low only
    at = lambda scene, k=0: first(scene) + k
    D = lambda i: E(i) - S(i)
    place(sfx, whoosh(1.6), S(0) + 0.8, 0.22)  # Theo lifts off
    im = first("immune")
    place(sfx, thump(), S(im + 2) + D(im + 2) * 0.35, 0.5)  # the high five
    place(sfx, thump(), S(im + 2) + D(im + 2) * 0.35 + 0.25, 0.45)  # Theo drops
    lo = first("lonely")
    for i in range(6):
        place(sfx, whoosh(0.6), S(lo + 1) + D(lo + 1) * 0.25 + i * 0.08, 0.1)  # the class teleports away
    mx = first("max")
    place(sfx, hum(E(at("climax", 4)) - S(mx) + 0.5), S(mx) + 0.6, 0.08)  # mind control: a low drone
    cl = first("climax")
    grab = S(cl + 4) + D(cl + 4) * 0.35
    place(sfx, thump(), grab, 0.6)
    place(sfx, whoosh(2.5), grab + 0.1, 0.25)  # the power switches off for everyone
    pf = first("payoff")
    place(sfx, whoosh(1.0), S(pf + 4) + D(pf + 4) * 0.3, 0.2)  # Theo trips and floats
    tz = first("tease")
    place(sfx, thump() * 0.6, S(tz) + 0.4, 0.3)  # the phone buzzes
    quiets = [(S(cl + 4), grab + 1.0)]
elif name == "secretly":  # cues mirror video/src/sh/Episode.tsx; soft and low only
    at = lambda scene, k=0: first(scene) + k
    D = lambda i: E(i) - S(i)
    for i in range(5):
        place(sfx, thump() * 0.5, S(0) + 0.8 + i * 0.35, 0.18)  # the tags pop in
    place(sfx, thump(), S(at("cold_open", 7)), 0.3)  # 87 -> 88
    m = first("market")
    for k in (3, 5, 7):
        place(sfx, thump(), S(m + k), 0.25)  # the seller's number jumps
    place(sfx, whoosh(1.0), S(at("secret", 2)), 0.18)  # into the flashback
    p = first("pitch")
    for x in np.arange(S(p + 4) + D(p + 4) * 0.6, E(p + 5), 0.9):
        place(sfx, thump() * 0.6, x, 0.12)  # heartbeat before the answer
    place(sfx, whoosh(2.0), S(p + 6), 0.2)  # Theo's number falls
    place(sfx, whoosh(1.5), S(first("win")) + D(first("win")) * 0.4, 0.22)  # the check
    c = first("crush")
    place(sfx, whoosh(2.0), S(c + 3), 0.22)  # the zero
    quiets = [(S(p + 4) + D(p + 4) * 0.6, E(p + 5)), (S(c + 2), E(c + 3))]
elif name == "stoptime":  # cues mirror video/src/st/Episode.tsx; soft and low only
    at = lambda scene, k=0: first(scene) + k
    D = lambda i: E(i) - S(i)
    stops = [S(0) + 0.05, S(at("rules", 3)) + 0.2, S(at("school", 2)) + D(at("school", 2)) * 0.6,
             S(at("viral")) + D(at("viral")) * 0.45, S(at("viral", 2)) + D(at("viral", 2)) * 0.6,
             S(at("bus", 3)) + 0.2, S(at("stage", 7)) + D(at("stage", 7)) * 0.5, S(at("ending", 3)) + 0.2]
    for x in stops:
        place(sfx, whoosh(1.2), x, 0.22)  # time stops: a soft rush
        place(sfx, thump() * 0.6, x + 0.05, 0.25)
    for x in (S(at("cold_open", 5)), S(at("bus", 5)) + 0.2, S(at("trick", 1)) + 0.2):
        place(sfx, whoosh(0.8), x, 0.2)  # time starts again
    place(sfx, thump(), S(at("cold_open", 5)) + 0.6, 0.5)  # the ball hits
    b = first("bus")
    place(sfx, hum(D(b) + D(b + 1) + 1.0), S(b), 0.08)  # the bus engine, low
    st = first("stage")
    for i in range(3):
        place(sfx, thump(), S(st + 6) + D(st + 6) * 0.25 * i, 0.35)  # 3, 2, 1
    place(sfx, whoosh(3.0), S(at("trick", 2)) + D(at("trick", 2)) * 0.5, 0.25)  # the crowd explodes
    quiets = [(S(b + 2), S(b + 5)), (S(st + 5), S(st + 7))]
elif name == "twice":  # cues mirror video/src/tw/Episode.tsx; soft and low only
    at = lambda scene, k=0: first(scene) + k
    D = lambda i: E(i) - S(i)
    F = lambda i, f: S(i) + D(i) * f
    place(sfx, thump(), 0.05, 0.5)  # "NO."
    co, aq, f1, f2 = first("cold_open"), first("aquarium"), first("final1"), first("final2")
    for x, d in ((S(co + 4), 1.5), (F(aq + 4, 0.55), 1.6), (S(at("final2")) - 1.1, 1.0)):
        place(sfx, whoosh(d), x, 0.3)  # midnight: the day rewinds
    claps = [S(co + 4) + 3.0, S(at("school")) - 0.2, S(at("cards", 1)), F(at("storage", 1), 0.0), S(aq), S(f1) - 0.2, S(f2) - 0.2]
    for x in claps:
        place(sfx, knock() * 0.5, x + 0.14, 0.3)  # the clapper
    for i in (at("cards", 2), at("storage", 4)):
        place(sfx, whoosh(0.9), S(i), 0.2)  # a win lands
    place(sfx, hum(D(f1 + 5) * 0.62), S(f1 + 5), 0.1)  # the truck, low
    place(sfx, thump(), F(f1 + 5, 0.62), 0.5)
    place(sfx, flyby(1.6), F(f2 + 3, 0.5), 0.25)  # the truck passes an empty intersection
    x = S(f2 + 6)
    while x < S(f2 + 9) + 0.2:  # a heartbeat under the new question, speeding up
        place(sfx, thump(), x, 0.3)
        place(sfx, thump() * 0.6, x + 0.18, 0.3)
        x += 1.0 - 0.45 * (x - S(f2 + 6)) / max(1.0, S(f2 + 9) - S(f2 + 6))
    place(sfx, whoosh(3.0), S(f2 + 10) + 0.4, 0.3)  # the studio explodes
    quiets = [(S(f1 + 6), E(f1 + 6)), (S(f2 + 6), S(f2 + 10))]
elif name in ("million", "fixit", "memory"):  # cues mirror video/src/{mi,fx,me}/Episode.tsx; soft and low only
    D = lambda i: E(i) - S(i)
    F = lambda i, f: S(i) + D(i) * f
    find = lambda text: next(i for i, l in enumerate(L) if l["text"].startswith(text))
    place(sfx, thump(), 0.05, 0.5)  # the hook lands
    if name == "million":
        for i, f in ((4, 0.15), (find("At midnight, it's gone"), 0.1), (find("He buys you a car"), 0.55)):
            place(sfx, whoosh(1.6), F(i, f), 0.3)  # cash turns to smoke
        for i in (find("The bill is 14"), find("24 hours later"), find("Your first payout")):
            place(sfx, whoosh(0.9), S(i) + 0.3, 0.2)  # a win lands
        place(sfx, thump(), S(find("Your bed is empty")), 0.5)
        x = S(find("And you give away your own"))
        place(sfx, whoosh(3.0), x, 0.25)
        quiets = [(S(find("Your bed is empty")), E(find("No cash. No note"))), (S(find("She hands you a napkin")), E(find("She hands you a napkin")))]
    elif name == "fixit":
        for i, f in ((1, 0.25), (3, 0.45), (find("You touch it. Then you sleep"), 0.05), (find("1. 2. 3."), 0.05)):
            place(sfx, whoosh(1.4), F(i, f), 0.25)  # the fix shimmer
            for k in range(3):
                place(sfx, knock() * 0.4, F(i, f) + k * 0.5, 0.25)  # 1-2-3
        place(sfx, thump(), 0.55, 0.5)  # the phone hits the sidewalk
        place(sfx, hum(D(find("Friday night")) + D(find("The bakery. The oven"))), S(find("Friday night")), 0.08)  # fire, low
        quiets = [(S(find("You can fix one of them")), E(find("And whichever you pick"))), (S(find("He hands you the watch")), E(find("He hands you the watch")))]
    else:
        for text in ("The rules. Anything you see", "Every question, you can see", "You do it in 1 look", "You read every page", "She tells you everything"):
            place(sfx, knock() * 0.5, S(find(text)) + 0.3, 0.25)  # the memory shutter
        place(sfx, thump(), S(find("Your phone rings")), 0.5)
        place(sfx, whoosh(2.0), S(find("You take off the microphone")) + 0.5, 0.3)
        place(sfx, whoosh(1.4), S(find("And you remember. You were 5")), 0.3)  # into the flashback
        quiets = [(S(find("On TV in the corner")), E(find("You don't look at it once"))), (S(find("The last page says")), E(find("She didn't lose her memory")))]
elif name in ("lies", "looks", "memshort"):  # standalone Shorts: a soft knock on every payout, a swell at the twist
    place(sfx, thump(), 0.05, 0.5)
    for l in L:
        if "dollars" in l["text"] or l["text"].startswith(("Monday", "Wednesday", "10 seconds")):
            place(sfx, knock() * 0.5, l["start"] + 0.2, 0.25)
    place(sfx, whoosh(2.0), L[-2]["start"], 0.25)
    quiets = [(L[-3]["start"], L[-3]["end"])]
elif name == "hundred2":  # cues mirror video/src/h2/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    steps = [es("step/floorboard", seed=k, events=1) for k in range(3)]
    for k in range(6):
        place(sfx, steps[k % 3], S(5) + 0.2 + k * 0.42, 0.25)  # you and Theo walk in
    place(sfx, es("crowd/cheer"), S(6), 0.12)  # the party sees Burger Boy
    place(sfx, es("chips/stack"), F(12, 0.25), 0.4)  # the stack slides onto red
    land = S(16) - 0.15
    balls, tt, k = [es("ball/bounce", seed=j) * 0.5 for j in range(4)], S(13) - 0.3, 0
    while tt < land:  # the ball rattling: ticks that slow down until it drops
        gap = 0.07 + 0.5 * ((tt - S(13)) / (land - S(13))) ** 2
        place(sfx, balls[k % 4], tt, 0.18)
        tt, k = tt + gap, k + 1
    place(sfx, es("crowd/cheer", seed=2), S(16) + 0.3, 0.3)  # red
    quiets = [(S(15), land)]  # the music drops out while the ball slows
elif name == "hundred3":  # cues mirror video/src/h3/Short.tsx (B version: exposed live); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump(), F(2, 0.55), 0.45)  # Max slams his keys on the felt
    place(sfx, thump(), F(6, 0.4), 0.4)  # RIGGED: the button on camera
    place(sfx, es("crowd/cheer", seed=2), S(9) + 0.2, 0.25)  # the live explodes
    place(sfx, knock() * 0.4, S(12) + 0.4, 0.25)  # the boss's text lands
    place(sfx, knock() * 0.4, F(12, 0.6), 0.25)
    place(sfx, knock() * 0.4, F(13, 0.25), 0.25)  # Max's dad's text
    place(sfx, knock() * 0.4, F(13, 0.65), 0.25)
    quiets = [(S(13), E(13))]  # the music drops under the dad's threat
elif name == "hundred4":  # cues mirror video/src/h4/Short.tsx (B: the ring drop); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("crowd/cheer", seed=3), F(7, 0.8), 0.22)  # sold out
    place(sfx, thump(), S(10) + 0.15, 0.4)  # the front door
    place(sfx, knock() * 0.4, F(12, 0.2), 0.25)  # mom's texts land
    place(sfx, knock() * 0.4, F(12, 0.6), 0.25)
    quiets = [(S(11), E(12))]  # the music drops under her dad and the notice
elif name == "hundred5":  # cues mirror video/src/h5/Short.tsx (B: all in on rings); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump(), F(0, 0.5), 0.4)  # the money drops to $114
    place(sfx, es("crowd/cheer", seed=4), F(4, 0.9), 0.2)  # 480 reserved
    place(sfx, knock() * 0.4, F(6, 0.55), 0.25)  # Max's post lands
    place(sfx, knock() * 0.4, F(8, 0.3), 0.25)  # her dad's texts
    place(sfx, knock() * 0.4, F(8, 0.6), 0.25)
    quiets = [(S(7), E(8))]  # the music drops under the crash and her dad
elif name == "hundred6":  # cues mirror video/src/h6/Short.tsx (A: 24 h underwater); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump() * 0.6, 0.85, 0.35)  # the ring lands in the tank
    place(sfx, thump(), F(4, 0.25), 0.45)  # the power cuts out
    place(sfx, es("crowd/cheer", seed=5), F(6, 0.35), 0.2)  # still gold
    place(sfx, knock() * 0.4, F(7, 0.3), 0.25)  # the DM lands
    place(sfx, knock() * 0.4, F(7, 0.65), 0.25)
    quiets = [(F(4, 0.25), F(6, 0.3)), (S(8), E(8))]  # the music drops in the dark and under Ava's line
elif name == "hundred7":  # cues mirror video/src/h7/Short.tsx (B: said no, 1,200 orders); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump() * 0.6, 0.3, 0.35)  # the orders jump
    for k, f in enumerate((0.08, 0.3, 0.52, 0.76)):  # each item sold
        place(sfx, es("chips/stack", seed=k + 1), F(3, f), 0.25)
    place(sfx, es("chips/stack", seed=7), F(5, 0.35), 0.3)  # Ava's savings
    place(sfx, es("phone/vibrate"), S(6) + 0.05, 0.25)  # the supplier's text
    quiets = [(S(7), E(7))]  # the music drops under Ava's line
elif name == "hundred8":  # cues mirror video/src/h8/Short.tsx (B: the cash-only guy); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump() * 0.6, 0.2, 0.35)  # the van doors swing open
    place(sfx, es("bag/drop"), F(3, 0.12) + 0.6, 0.3)  # the cash lands in his hand
    place(sfx, es("plate/ceramic"), S(5) + 0.85, 0.2)  # the ring hits the glass
    tt = S(5) + 0.9
    while tt < F(5, 0.55):  # a soft tick under the 10-second count
        place(sfx, click() * 0.5, tt, 0.15)
        tt += (F(5, 0.55) - S(5) - 0.9) / 10
    place(sfx, thump(), F(5, 0.55), 0.4)  # green
    place(sfx, es("phone/vibrate"), S(7) + 0.05, 0.25)  # the last text
    quiets = [(F(5, 0.55), E(6))]  # the music drops when it turns green
elif name == "hundred9":  # cues mirror video/src/h9/Short.tsx (A: crash Max's party); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    tt = F(2, 0.75)
    while tt < S(5):  # a heartbeat under the 60-second countdown, speeding up
        place(sfx, beat_, tt, 0.3)
        tt += max(0.45, 0.85 - 0.4 * (tt - F(2, 0.75)) / (S(5) - F(2, 0.75)))
    for f in (0.34, 0.51, 0.66, 0.81):
        place(sfx, es("bag/drop"), F(3, f), 0.22)  # each brick lands in Ava's bag
    place(sfx, thump(), S(5), 0.45)  # Max on the stairs
    place(sfx, thump() * 0.6, F(6, 0.72), 0.35)  # cops called
    quiets = [(S(5), E(5))]
elif name == "hundred10":  # cues mirror video/src/h10/Short.tsx (B: show the cops); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump() * 0.6, 0.2, 0.35)  # the cops' light hits the room
    place(sfx, es("bag/drop"), S(3) + 0.3, 0.25)  # the box opens
    place(sfx, es("phone/vibrate"), F(3, 0.6), 0.25)  # Theo's phone, the last text
    place(sfx, thump(), F(5, 0.55), 0.4)  # "Keep it."
    place(sfx, thump() * 0.7, F(6, 0.6), 0.35)  # Ava's dad on the stairs
    quiets = [(S(6), E(7))]
elif name == "hundred11":  # cues mirror video/src/h11/Short.tsx (B: tell her dad the truth); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, thump() * 0.5, 0.15, 0.3)  # you step in front of her dad
    for f in (0.385, 0.49, 0.72):  # the three tips land on the spoken numbers
        place(sfx, es("phone/vibrate"), F(3, f) - 0.05, 0.22)
        place(sfx, es("chips/stack"), F(3, f), 0.2)
    place(sfx, es("crowd/cheer"), F(3, 0.45), 0.12)  # the live chat goes crazy
    place(sfx, thump(), F(7, 0.1), 0.4)  # "10,000 by prom"
    place(sfx, thump() * 0.7, F(7, 0.55), 0.35)  # "Ava changes schools"
    quiets = [(S(6), E(7))]
elif name == "hundred12":  # cues mirror video/src/h12/Short.tsx (the finale); soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    for k in range(9):  # wire snips and taps while everyone works
        place(sfx, click(), S(2) + 0.4 + k * 0.75, 0.25)
    place(sfx, es("chips/stack"), F(3, 0.33), 0.25)  # the counter hits 1,000
    place(sfx, es("crowd/cheer"), S(4) + 0.3, 0.06)  # the gym
    for f in (0.444, 0.689, 0.786):  # the sale lands on the spoken numbers
        place(sfx, es("phone/vibrate"), F(6, f) - 0.05, 0.2)
        place(sfx, es("chips/stack"), F(6, f), 0.2)
    beat_ = es("heart/beat")
    for k in range(5):  # 10 seconds to midnight
        place(sfx, beat_, S(7) + k * 0.75, 0.3)
    place(sfx, es("crowd/cheer"), E(8) - 0.2, 0.16)  # $10,000
    place(sfx, click(), F(9, 0.9), 0.3)  # the keys land in your hand
    quiets = [(S(7), E(8) - 0.2)]
elif name == "hundredfull":  # the long cut (tts/long.py): the parts' own effects are in voice.wav; a swoosh per chapter card
    for c in json.loads((pub / "edit.json").read_text())["cards"]:
        place(sfx, swoosh(), c["at"] / 30 - 0.25, 0.12)
    quiets = []
elif name == "own8":  # cues mirror video/src/o8/Short.tsx (the long cut's new scenes); soft and low
    at_ = lambda s, f=0.0: next(l["start"] + (l["end"] - l["start"]) * f for l in L if l["text"].startswith(s))
    beat_, buzz, cash = es("heart/beat"), es("phone/vibrate"), es("chips/stack")
    place(sfx, es("book/place"), at_("Sign the layoff"), 0.25)
    place(sfx, thump(), at_("One signature", 0.6), 0.35)  # the pen goes down
    place(sfx, whoosh(0.7), at_("Then you turn", 0.5), 0.25)  # the chair turns
    for k in range(3): place(sfx, es("plate/ceramic", seed=k + 1), at_("3 lobsters!") + 0.2 + k * 0.12, 0.22)
    place(sfx, es("laugh/crowd"), at_("I am so, so", 0.9), 0.06)
    place(sfx, cash, at_("The bill is", 0.75), 0.25)
    for k in range(5): place(sfx, beat_, at_("Was any of that") + k * 0.8, 0.22)
    for k in range(6): place(sfx, buzz, at_("By midnight") + k * 0.35, 0.18)
    place(sfx, impact(), at_("By midnight", 0.6), 0.25)
    place(sfx, thump(), at_("No. He gets", 0.45), 0.35)
    for f in (0.5, 0.64, 0.8): place(sfx, thump(), at_("Only 3 people", f), 0.3)
    for k in range(5): place(sfx, es("book/place", seed=k + 1), at_("You open the company", 0.3) + k * 0.5, 0.14)  # pages
    place(sfx, whoosh(0.8), at_("8 a.m."), 0.15)
    for k in range(8): place(sfx, thump(), at_("All in favor", 0.75) + 0.2 + k * 0.16, 0.12)  # hands up
    for k in range(4): place(sfx, beat_, at_("The real books?") + k * 0.8, 0.28)
    place(sfx, es("door/opening"), at_("Then the door"), 0.35)
    place(sfx, es("gasp/breath"), at_("I am. And", 0.5), 0.2)
    place(sfx, click(), at_("He puts his phone", 0.85), 0.3)
    for k in range(5): place(sfx, beat_, at_("You idiot!") + k * 0.75, 0.25)
    for k in range(8): place(sfx, thump(), at_("One by one") + 0.3 + k * 0.24, 0.12)  # hands down
    place(sfx, thump(), at_("Vera. I finally", 0.6), 0.35)
    place(sfx, es("crowd/cheer"), at_("Security walks", 0.5), 0.12)
    for k in range(5): place(sfx, es("step/concrete", seed=k, events=1), at_("Her dad doesn't") + 0.3 + k * 0.5, 0.18)
    place(sfx, whoosh(0.6), at_("That night, you finally", 0.6), 0.12)  # the envelope opens
    place(sfx, thump(), at_("Um. Your card", 0.6), 0.35)
    place(sfx, cash, at_("She pays."), 0.22)
elif name == "own6yt":  # cues mirror video/src/o6/Short.tsx (the vote-free cut); soft and low
    at_ = lambda i, n: L[i]["at"][n]
    place(sfx, swoosh(0.35), at_(0, 5) - 0.15, 0.28)  # the camera jumps onto his face
    for k in range(4): place(sfx, es("step/concrete", seed=k, events=1), S(2) + 0.1 + k * 0.4, 0.16)  # you walk to the front
    place(sfx, es("metal/drop"), at_(2, 8) + 0.1, 0.12)  # the officer lifts the handcuffs
    for k in range(3): place(sfx, click(), at_(7, k * 2), 0.4)  # name, bank, signature
    place(sfx, es("gasp/breath"), at_(7, 5) + 0.35, 0.18)  # the whole row sees it
    place(sfx, thump(), at_(8, 8), 0.4)  # "you're the thief"
    place(sfx, click(), S(11) + 0.45, 0.45); place(sfx, thump(), S(11) + 0.45, 0.35)  # cuffed
    for k in range(6): place(sfx, es("step/concrete", seed=k + 9, events=1), S(11) + 0.9 + k * 0.33, 0.13)  # they walk him out
    for k in range(2): place(sfx, thump(), S(12) - 0.25 + k * 0.17, 0.35)  # the judge's hammer
    for k in range(5): place(sfx, es("heart/beat"), S(15) + k * 0.75, 0.28)
    quiets = [(E(9) + 0.02, S(10)), (E(13), S(14) + 0.05)]
elif name == "own7yt":  # cues mirror video/src/o7/Short.tsx (the vote-free cut); soft and low
    at_ = lambda i, n: L[i]["at"][n]
    for b in (0.05, 0.5, 0.86, 1.2): place(sfx, thump(), b + 0.03, 0.22)  # his palm on the glass
    place(sfx, swoosh(0.35), at_(1, 6) - 0.15, 0.22)  # from live TV to jail
    place(sfx, swoosh(0.35), at_(2, 3) - 0.15, 0.2)  # your company
    place(sfx, swoosh(0.35), at_(2, 8) - 0.1, 0.22)  # back to the day he paid
    place(sfx, es("paper/ball"), at_(5, 2), 0.2)  # the check comes out
    place(sfx, swoosh(0.35), at_(6, 5), 0.2)  # it stops above the slot
    place(sfx, es("gasp/breath"), at_(7, 9) + 0.3, 0.16)  # so it's hers
    for k in range(6): place(sfx, es("step/concrete", seed=k, events=1), S(9) + 0.3 + k * 0.4, 0.14)  # the guard walks him off
    for k in range(2): place(sfx, es("phone/vibrate"), at_(11, 4) + k * 0.35, 0.25)
    place(sfx, es("door/opening"), S(12) - 0.1, 0.25)  # the jail door
    for k in range(4): place(sfx, es("step/concrete", seed=k + 9, events=1), S(12) + 0.2 + k * 0.42, 0.15)
    place(sfx, click(), at_(14, 8) + 0.3, 0.5); place(sfx, thump(), at_(14, 8) + 0.32, 0.3)  # SENT
    for k in range(5): place(sfx, es("heart/beat"), S(15) + k * 0.75, 0.26)
    quiets = [(E(6) + 0.02, S(7)), (E(13), S(14) + 0.05)]
elif name == "own8yt":  # cues mirror video/src/o8v/Short.tsx (the vertical finale)
    at_ = lambda s, f=0.0: next(l["start"] + (l["end"] - l["start"]) * f for l in L if l["text"].startswith(s))
    beat_ = es("heart/beat")
    for k in range(8): place(sfx, thump(), at_("Every single") + k * 0.12, 0.12)  # hands up
    place(sfx, es("door/opening"), at_("Then the door"), 0.35)
    place(sfx, es("gasp/breath"), at_("I am. And", 0.5), 0.2)
    place(sfx, click(), at_("Put the kid") - 0.15, 0.3)
    place(sfx, es("switch/lamp"), at_("You're 16", 0.66) + 0.52, 0.35); place(sfx, thump(), at_("You're 16", 0.66) + 0.55, 0.3)  # the lamp goes on: Vera
    place(sfx, swoosh(0.35), at_("Put the kid", 0.36) - 0.1, 0.2)  # back to live TV
    for k in range(5): place(sfx, beat_, at_("You idiot!") + k * 0.75, 0.25)
    for k in range(8): place(sfx, thump(), at_("One by one") + 0.3 + k * 0.2, 0.12)  # hands down
    place(sfx, thump(), at_("Vera. I finally", 0.6), 0.35)
    place(sfx, thump(), at_("Um. Your card", 0.6), 0.35)
    place(sfx, es("chips/stack"), at_("She pays."), 0.22)
elif name == "ownfull":  # the long cut: each part's own effects (stem.wav = voice + effects, so the effects are the difference), laid where
    # video/src/owl/Long.tsx shows that part's picture (each line owns half the pause on either side), + a swoosh per chapter
    stems = {}
    for j, l in enumerate(L):
        part, base = l["src"][0], l["src"][2]
        if part not in stems:
            d = ROOT / "video/public" / ("own1yt" if part == 1 else f"own{part}")
            st, vo = [sf.read(d / f, dtype="float32")[0] for f in ("stem.wav", "voice-level.wav" if part == 8 else "voice.wav")]
            stems[part] = st[:len(vo)] - vo[:len(st)]
        a = 0 if j == 0 else (E(j - 1) + S(j)) / 2
        b = n / SR if j == len(L) - 1 else (E(j) + S(j + 1)) / 2
        src0 = int(max(0, base + a - S(j)) * SR)
        seg = stems[part][src0:src0 + int(b * SR) - int(a * SR)]
        sfx[int(a * SR):int(a * SR) + len(seg)] += seg
        if l.get("chapter"):
            place(sfx, swoosh(), S(j) - 0.4, 0.12)
    at_ = lambda s: next(l["start"] for l in L if l["text"].startswith(s))
    quiets = [(at_(a) - 0.1, at_(b)) for a, b in (("Was any of that", "2.4 billion dollars. And your"), ("Then the door opens. It's Ella", "I am. And"), ("Put the kid on", "One by one"),
                                                  ("That night, you finally", "So you take her"), ("The bank froze", "You own 2.4"))]
elif name == "choice":  # cues mirror video/src/ch/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    tt = 0.3
    while tt < S(6):  # a heartbeat under the 10-second timer that speeds up
        place(sfx, beat_, tt, 0.35)
        tt += 0.9 - 0.5 * tt / S(6)
    place(sfx, es("bag/drop"), F(6, 0.4), 0.4)  # the case lands in your hands
    place(sfx, es("car_engine/start"), F(10, 0.2), 0.25)  # Theo's car
    place(sfx, es("gasp/breath"), F(14, 0.3), 0.15)
    quiets = [(S(5), S(6)), (S(15), E(15))]
elif name == "balance":  # cues mirror video/src/ba/Short.tsx
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("phone/vibrate"), F(4, 0.15), 0.3)  # her reply lands
    place(sfx, es("phone/vibrate", seed=2), S(10), 0.35)  # her phone lights up on the table
    place(sfx, es("crowd/cheer"), F(7, 0.8), 0.12)  # the game crowd
    quiets = [(S(2), F(4, 0.2)), (S(11), E(11))]
elif name == "cringe":  # cues mirror video/src/cr/Short.tsx
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("person/fall"), 0.0, 0.45)  # frame 1: you hit the floor
    place(sfx, es("book/place"), 0.25, 0.3)
    place(sfx, es("laugh/crowd"), F(4, 0.5), 0.15)  # the class laughs at "Mom"
    place(sfx, es("laugh/crowd", seed=2), F(7, 0.7), 0.15)  # the lunch line
    quiets = [(S(10), E(10))]
elif name in ("ghost1", "ghost1yt"):  # cues mirror video/src/gh/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("plate/ceramic"), 0.15, 0.2)  # the tray in frame 1
    place(sfx, es("switch/lamp"), S(4) - 0.25, 0.25)  # the ring light clicks on as the mask goes on
    place(sfx, es("door/opening"), S(5) - 0.5, 0.2)  # mom at the door
    steps = [es("step/concrete", seed=k, events=1) for k in range(3)]
    for k in range(5):
        place(sfx, steps[k % 3], S(10) + 0.1 + k * 0.4, 0.22)  # Jace walks in
    place(sfx, es("crowd/cheer"), F(11, 0.6), 0.15)  # "I'm GHOST"
    place(sfx, es("phone/vibrate"), S(13) + 0.1, 0.35)  # Jace's text
    beat_ = es("heart/beat")
    for k in range(6):
        place(sfx, beat_, S(14) + k * 0.7, 0.3)  # a heartbeat under the threat and the question
    quiets = [(S(14), E(14) + 0.3)]
elif name in ("ghost2", "ghost2yt"):  # cues mirror video/src/g2/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("crowd/cheer"), 0.1, 0.12)  # the cafeteria hypes Jace
    place(sfx, es("phone/vibrate"), S(4) + 0.1, 0.3)  # the threat, in the catch-up
    steps = [es("step/concrete", seed=k, events=1) for k in range(3)]
    for k in range(3):
        place(sfx, steps[k % 3], S(6) + 0.1 + k * 0.4, 0.22)  # you walk up to Jace
    place(sfx, es("crowd/cheer"), F(9, 0.6), 0.2)  # the unmasking
    place(sfx, es("crowd/cheer"), S(14) + 0.3, 0.18)  # fans on the lawn
    place(sfx, es("door/opening"), S(16) - 0.5, 0.22)  # Mom opens the door
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(17) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(16) - 0.4, S(16))]
elif name in ("ghost3", "ghost3yt"):  # cues mirror video/src/g3/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("crowd/cheer"), S(2) + 0.2, 0.12)  # fans on the lawn, the catch-up
    place(sfx, es("phone/vibrate"), S(4) + 0.1, 0.3)  # YouTube Studio
    place(sfx, es("car_engine/start"), S(7) - 0.3, 0.18)  # the 3 AM truck
    place(sfx, es("door/opening"), S(8) + 0.2, 0.2)  # the new house
    steps = [es("step/concrete", seed=k, events=1) for k in range(3)]
    for k in range(3):
        place(sfx, steps[k % 3], S(13) + 0.1 + k * 0.45, 0.22)  # Zoe walks up
    place(sfx, es("car_engine/start", seed=2), S(15) + 0.2, 0.18)  # the second truck
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(18) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(16) - 0.4, S(16))]
elif name in ("ghost4", "ghost4yt"):  # cues mirror video/src/g4/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("switch/lamp"), 0.2, 0.2)  # the ring light
    beat_ = es("heart/beat")
    for k in range(3):
        place(sfx, beat_, S(3) + 0.4 + k * 0.7, 0.2)  # the horror movie
    place(sfx, es("phone/vibrate"), S(6) + 0.2, 0.3)  # Jace posts
    place(sfx, es("phone/vibrate", seed=2), S(9) + 0.1, 0.3)  # the brand email
    place(sfx, es("car_engine/start"), S(12) - 0.2, 0.2)  # the black car
    place(sfx, es("door/opening"), S(13) - 0.3, 0.2)  # the car door
    for k in range(5):
        place(sfx, beat_, S(16) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(14) - 0.4, S(14))]
elif name in ("ghost5", "ghost5yt"):  # cues mirror video/src/g5/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    steps = [es("step/concrete", seed=k, events=1) for k in range(3)]
    for k in range(3):
        place(sfx, steps[k % 3], 0.1 + k * 0.45, 0.2)  # the courthouse hallway
    place(sfx, es("book/place"), S(3) + 0.3, 0.25)  # Zoe's dad slaps the file down
    place(sfx, es("door/opening"), S(4) - 0.3, 0.2)  # the courtroom doors
    place(sfx, es("laugh/crowd"), F(5, 0.8), 0.12)  # the school laughs at "fake"
    place(sfx, es("switch/lamp"), S(7) + 0.5, 0.2)  # the screen comes on
    place(sfx, es("crowd/cheer"), F(8, 0.7), 0.15)  # the gallery gasps at $2M
    beat_ = es("heart/beat")
    for k in range(4):
        place(sfx, beat_, S(12) + k * 0.7, 0.25)  # the IRS man
    for k in range(5):
        place(sfx, beat_, S(14) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(11) - 0.4, S(11))]
elif name in ("ghost6", "ghost6yt"):  # cues mirror video/src/g6/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("book/place"), 0.3, 0.22)  # you sign the tax papers
    beat_ = es("heart/beat")
    for k in range(3):
        place(sfx, beat_, 0.9 + k * 0.7, 0.22)  # the bank drains to $0
    place(sfx, es("phone/vibrate"), S(6) + 0.2, 0.3)  # the cancelled deals
    place(sfx, es("door/opening"), S(7) + 0.2, 0.18)  # the trash bin lid
    place(sfx, es("phone/vibrate", seed=2), S(10) - 0.2, 0.32)  # Zoe's text
    for k in range(5):
        place(sfx, beat_, S(11) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(10) - 0.4, S(10))]
elif name in ("ghost7", "ghost7yt"):  # cues mirror video/src/g7/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("switch/lamp"), 0.2, 0.22)  # the ring light, live
    chips = es("chips/stack")
    for k in range(5):
        place(sfx, chips, S(3) + 0.2 + k * (S(5) - S(3) - 0.6) / 5, 0.22)  # each Super Chat lands
    place(sfx, es("crowd/cheer"), S(5) + 0.1, 0.12)  # the chat goes wild (soft)
    place(sfx, es("plate/ceramic"), S(6) + 0.4, 0.18)  # the restaurant
    place(sfx, es("step/floorboard"), S(9) - 0.5, 0.25)  # Jace walks up
    place(sfx, es("book/place"), S(10) + 0.1, 0.25)  # the paid bill on the table
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(11) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(9) - 0.3, S(9))]
elif name in ("ghost8", "ghost8yt"):  # cues mirror video/src/g8/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("phone/vibrate"), 0.3, 0.25)  # the call to the restaurant
    place(sfx, es("chips/stack"), S(1) + 0.4, 0.22)  # SOLD
    place(sfx, es("plate/ceramic"), S(3) + 0.3, 0.18)  # the restaurant
    place(sfx, es("step/floorboard"), S(8) + 0.2, 0.25)  # Jace walks out
    place(sfx, es("book/place"), F(8, 0.55), 0.25)  # page 2
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(10) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(9) - 0.3, S(9))]
elif name in ("ghost9", "ghost9yt"):  # cues mirror video/src/g9/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("plate/ceramic"), 0.3, 0.2)  # opening night
    place(sfx, es("chips/stack"), S(4) + 0.3, 0.22)  # $40,000
    place(sfx, es("plate/ceramic"), S(5) + 0.2, 0.18)  # Zoe's family table
    place(sfx, es("book/place"), S(7) + 0.3, 0.22)  # the receipt
    place(sfx, es("step/floorboard"), S(8) + 0.2, 0.25)  # Jace walks in
    place(sfx, es("book/place"), S(9) + 0.4, 0.25)  # the debt papers
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(11) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(9) - 0.3, S(9))]
elif name in ("ghost10", "ghost10yt"):  # cues mirror video/src/g10/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("book/place"), 0.3, 0.22)  # Dad's papers on the desk
    place(sfx, es("book/place", seed=2), F(2, 0.75), 0.3)  # the VOID stamp
    place(sfx, es("chips/stack"), S(4) + 0.3, 0.2)  # the debt drains to $0
    place(sfx, es("step/floorboard"), S(7) - 0.1, 0.25)  # Zoe bursts in
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(8) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(5) - 0.3, S(5))]
elif name in ("ghost11", "ghost11yt"):  # cues mirror video/src/g11/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("chips/stack"), 0.35, 0.2)  # the debt drains to $0
    place(sfx, es("crowd/cheer"), S(2) + 0.2, 0.1)  # 400 masks on the floor
    place(sfx, es("door/opening"), S(5) - 0.1, 0.25)  # the chaperone walks in
    for k in range(4):
        place(sfx, es("step/floorboard", seed=k, events=1), S(5) + 0.3 + k * 0.4, 0.2)  # Dad's steps across the floor
    place(sfx, es("gasp/breath"), S(7) + 0.1, 0.2)  # Jace
    beat_ = es("heart/beat")
    for k in range(5):
        place(sfx, beat_, S(8) + k * 0.7, 0.3)  # a heartbeat under the vote
    quiets = [(S(6) - 0.3, S(6))]
elif name in ("ghostfull", "ownfull"):  # the long cut: each part's own effects (its sfx.wav stem, `mix.py <part> --stem`), laid where
    # video/src/gl/Long.tsx shows that part's picture (each line owns half the pause on either side), + a swoosh per chapter
    stems = {}
    for j, l in enumerate(L):
        part, base = (l["src"][0], l["src"][2]) if "src" in l else l["vis"]
        if part not in stems:
            if name == "ghostfull":
                stems[part] = sf.read(ROOT / "video/public" / ("ghost12" if part == 12 else f"ghost{part}yt") / "sfx.wav", dtype="float32")[0]
            else:  # own parts keep stem.wav = voice + effects: the effects are the difference
                d = ROOT / "video/public" / ("own1yt" if part == 1 else f"own{part}")
                st, vo = sf.read(d / "stem.wav", dtype="float32")[0], sf.read(d / "voice.wav", dtype="float32")[0]
                stems[part] = st[:len(vo)] - vo[:len(st)]
        a = 0 if j == 0 else (E(j - 1) + S(j)) / 2
        b = n / SR if j == len(L) - 1 else (E(j) + S(j + 1)) / 2
        src0 = int(max(0, base + a - S(j)) * SR)
        seg = stems[part][src0:src0 + int(b * SR) - int(a * SR)]
        sfx[int(a * SR):int(a * SR) + len(seg)] += seg
        if l.get("chapter"):
            place(sfx, swoosh(), S(j) - 0.4, 0.12)
elif name == "ghost12":  # cues mirror video/src/g12/Short.tsx (the FINAL); earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    for k in range(4):
        place(sfx, beat_, S(3) + k * 0.6, 0.3)  # you reach for your mask
    place(sfx, es("gasp/breath"), S(4) + 0.4, 0.2)  # the mask comes off
    place(sfx, es("chips/stack"), S(5) + 0.3, 0.2)  # the debt climbs back
    place(sfx, es("crowd/cheer"), S(7) + 0.1, 0.08)  # 400 masks turn around
    place(sfx, es("phone/vibrate"), S(8) + 0.2, 0.25)  # the clip trends
    place(sfx, es("chips/stack", seed=1), F(9, 0.55), 0.2)  # +$1,000,000
    place(sfx, es("door/opening"), S(10) + 0.2, 0.25)  # Jace's door
    place(sfx, es("chips/stack", seed=2), F(10, 0.5), 0.2)  # paid: the debt drains to $0
    for k in range(4):
        place(sfx, es("step/concrete", seed=k, events=1), S(12) + 0.4 + k * 0.4, 0.18)  # Dad walks up
    place(sfx, es("crowd/cheer", seed=1), S(15) + 0.2, 0.1)  # THE END
    quiets = [(S(4) - 0.3, S(4))]
elif name == "own1":  # cues mirror video/src/ow/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("chips/stack"), 0.35, 0.2)  # what you secretly own climbs to $2.4 billion
    place(sfx, es("book/place"), S(2) + 0.2, 0.25)  # the will on the desk
    for k in range(4):
        place(sfx, es("step/concrete", seed=k, events=1), 0.15 + S(6) + k * 0.33, 0.18)  # you walk into the boardroom
    place(sfx, es("book/place", seed=2), S(7) + 0.3, 0.25)  # the layoff list
    place(sfx, es("phone/vibrate"), S(9) - 0.4, 0.3)  # Ella calls
    place(sfx, es("door/opening"), S(10) + 0.3, 0.25)  # her dad walks in
    beat_ = es("heart/beat")
    for k in range(6):
        place(sfx, beat_, S(11) + k * 0.7, 0.3)  # a heartbeat under the begging and the question
    quiets = [(S(8) - 0.3, S(8))]
elif name == "bg1":  # cues mirror video/src/bg/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), 0.35, 0.25)  # you catch the falling sign
    place(sfx, es("car_engine/start"), S(2) - 0.4, 0.15)  # the black car
    place(sfx, es("bag/drop", seed=2), F(5, 0.75) + 0.35, 0.3)  # ball to the face
    place(sfx, es("phone/vibrate"), S(11) + 0.2, 0.35)  # unknown number
    beat_ = es("heart/beat")
    for k in range(7):
        place(sfx, beat_, S(12) + k * 0.7, 0.3)  # a heartbeat under the threat and the question
    quiets = [(S(12) - 0.2, E(12) + 0.3)]
elif name == "doubt":  # cues mirror video/src/dt/Episode.tsx: a soft phone buzz on every ding; earshot foley, low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    find = lambda s: next(i for i, l in enumerate(L) if l["text"].startswith(s))
    buzz = es("phone/vibrate")
    dings = [S(1), S(3), S(7), S(10), S(17), S(20), S(23)] + [F(find("The whole showroom"), f) for f in (0.2, 0.44, 0.68)]
    dings += [F(find("Ding, ding, ding"), f) for f in (0, 0.3, 0.6, 0.9)]
    for d in dings:
        place(sfx, buzz, d, 0.22)
    g = find("Ding. Ding. Ding. Ding.")
    for k in range(8):
        place(sfx, buzz, F(g, k / 8), 0.18)  # the gala: dings pile up
    place(sfx, es("crowd/cheer"), F(find("Then 10 more"), 0.3), 0.22)  # the ovation
    place(sfx, buzz, S(find("Ding. But not your phone")), 0.3)  # Theo's phone
    quiets = [(S(find("Asch.")) - 0.6, E(find("Asch."))), (S(find("Ding. But not your phone")) - 0.4, S(find("Ding. But not your phone")))]
elif name == "dollar":  # cues mirror video/src/dl/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("chips/stack"), F(5, 0.6), 0.25)  # card worth $400
    place(sfx, es("chips/stack"), F(8, 0.7), 0.3)  # bike sold, $3,000
    place(sfx, es("bag/drop"), F(11, 0.6), 0.25)  # deal, keys
    for k in range(4): place(sfx, es("heart/beat"), S(14) + k * 0.5, 0.3)  # it was her sale
    quiets = [(S(9) - 0.2, S(9) + 0.3), (S(14) - 0.2, E(16) + 0.3)]
elif name == "fake1":  # cues mirror video/src/fb/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("chips/stack"), F(2, 0.5), 0.25)  # her $500
    for k in range(3): place(sfx, es("heart/beat"), S(1) + k * 0.5, 0.25)  # since 7th grade
    place(sfx, es("laugh/crowd"), S(7) + 0.2, 0.12)  # lunch, she laughs
    place(sfx, es("chips/stack"), F(9, 0.6), 0.3)  # Tyler's $5,000
    for k in range(5): place(sfx, es("heart/beat"), S(14) + k * 0.5, 0.3)  # both pockets
    quiets = [(S(13) - 0.2, E(14) + 0.3)]
elif name == "rent1":  # cues mirror video/src/rn/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), F(4, 0.4), 0.25)  # card declined
    place(sfx, es("bag/drop"), F(11, 0.55), 0.2)  # the envelope
    for k in range(4): place(sfx, es("heart/beat"), S(13) + k * 0.5, 0.3)  # her note
    quiets = [(S(8) - 0.2, E(8) + 0.2), (S(13) - 0.2, E(14) + 0.3)]
elif name == "rich1":  # cues mirror video/src/wn/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), F(4, 0.5), 0.25)  # you bought the dealership
    place(sfx, es("bag/drop"), F(9, 0.6), 0.2)  # sent
    for k in range(4): place(sfx, es("heart/beat"), S(15) + k * 0.5, 0.3)  # she sees the cup
    quiets = [(S(6) - 0.2, E(7) + 0.2), (S(15) - 0.2, E(15) + 0.3)]
elif name == "pencil":  # cues mirror video/src/pc/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), F(4, 0.5), 0.25)  # Mason takes the credit
    for k in range(3): place(sfx, es("heart/beat"), S(7) + k * 0.5, 0.3)  # the note
    quiets = [(S(4) - 0.3, S(4) + 0.2), (S(9) - 0.2, E(10) + 0.3)]
elif name == "prom":  # cues mirror video/src/pm/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), F(5, 0.5), 0.25)  # the phones are fake
    for k in range(3): place(sfx, es("heart/beat"), S(9) + k * 0.5, 0.3)  # who's taking me?
    quiets = [(S(5) - 0.3, S(5) + 0.2), (S(11) - 0.2, E(11) + 0.3)]
elif name == "race":  # cues mirror video/src/rc/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), F(6, 0.5), 0.25)  # Theo's coin crashes
    beat_ = es("heart/beat")
    for k in range(3): place(sfx, beat_, S(8) + k * 0.5, 0.3)  # who won?
    quiets = [(S(6) - 0.3, S(6) + 0.2), (S(11) - 0.2, E(11) + 0.3)]
elif name == "drop":  # cues mirror video/src/dp/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    for k in range(3): place(sfx, beat_, S(4) + k * 0.5, 0.3)  # she's on the ground
    place(sfx, es("bag/drop"), F(5, 0.35), 0.3)  # you drop the bag
    place(sfx, es("bag/drop"), F(9, 0.5), 0.25)  # her bag handed over
    quiets = [(S(5) - 0.3, E(5) + 0.2), (S(11) - 0.2, E(11) + 0.3)]
elif name == "number":  # cues mirror video/src/nm/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    for k in range(3): place(sfx, beat_, S(5) - 1.2 + k * 0.5, 0.3)  # before you choose
    place(sfx, es("bag/drop"), F(10, 0.5), 0.25)  # the cash handed over
    quiets = [(S(5) - 0.3, S(5) + 0.2), (S(11) - 0.2, E(11) + 0.3)]
elif name == "car":  # cues mirror video/src/ca/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    for k in range(4): place(sfx, beat_, S(6) + k * 0.6, 0.3)  # just you and her
    place(sfx, es("bag/drop"), F(9, 0.5), 0.25)  # the cash handed over
    quiets = [(S(7) - 0.3, E(7) + 0.2), (S(11) - 0.2, E(11) + 0.3)]
elif name == "steal":  # cues mirror video/src/st/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    beat_ = es("heart/beat")
    for k in range(4): place(sfx, beat_, S(5) + k * 0.5, 0.3)  # waiting for the cards
    place(sfx, es("bag/drop"), F(9, 0.5), 0.25)  # the cash handed over
    quiets = [(S(6) - 0.3, S(6) + 0.2), (S(11) - 0.2, E(11) + 0.3)]
elif name == "dad":  # cues mirror video/src/dd/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), 0.35, 0.3)  # the $50,000 lands
    place(sfx, es("bag/drop"), F(8, 0.55), 0.25)  # the cash handed back
    beat_ = es("heart/beat")
    for k in range(4): place(sfx, beat_, S(10) + k * 0.7, 0.3)
    quiets = [(S(11) - 0.2, E(11) + 0.3)]
elif name == "clock":  # cues mirror video/src/cl/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    tick = es("heart/beat")
    for k in range(4): place(sfx, tick, S(2) + k * 0.8, 0.2)  # the clock starts
    place(sfx, es("bag/drop"), F(5, 0.8), 0.25)  # boxes stack up
    place(sfx, es("phone/vibrate"), S(6), 0.35)  # the reversed payment
    for k in range(5): place(sfx, tick, S(9) - 1.8 + k * 0.4, 0.3)  # the last seconds
    quiets = [(S(12) - 0.2, E(12) + 0.3)]
elif name == "oops":  # cues mirror video/src/oo/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("phone/vibrate"), 0.1, 0.3)  # the transfer lands
    place(sfx, es("bag/drop"), F(7, 0.5), 0.25)  # the cash handed back
    beat_ = es("heart/beat")
    for k in range(5): place(sfx, beat_, S(10) + k * 0.7, 0.3)
    quiets = [(S(11) - 0.2, E(11) + 0.3)]
elif name == "away":  # cues mirror video/src/aw/Short.tsx; soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), 0.35, 0.25)  # the cash stack
    place(sfx, es("laugh/crowd"), F(7, 0.5), 0.1)  # cafeteria murmur
    place(sfx, es("door/opening"), S(9) - 0.5, 0.2)  # her dad's car door
    beat_ = es("heart/beat")
    for k in range(6): place(sfx, beat_, S(11) + k * 0.7, 0.3)
    quiets = [(S(13) - 0.2, E(13) + 0.4)]
elif name == "fake":  # cues mirror video/src/fk/Short.tsx; earshot foley, soft and low
    F = lambda i, f: S(i) + (E(i) - S(i)) * f
    place(sfx, es("bag/drop"), 0.2, 0.25)  # the cash slapped on the table
    place(sfx, es("door/opening"), S(9) - 0.5, 0.2)  # home
    place(sfx, es("car_engine/start"), S(11) - 0.5, 0.15)  # Tyler's car
    beat_ = es("heart/beat")
    for k in range(6):
        place(sfx, beat_, S(13) + k * 0.7, 0.3)  # a heartbeat under the last scene
    quiets = [(S(15) - 0.2, E(15) + 0.4)]
elif name == "hearthq":  # cues mirror video/src/hq/Film.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    for k in range(10): place(sfx, beat_, k * 0.42, 0.35)  # her dad's heart, racing on the gurney
    place(sfx, impact(), F("paid", 0.5), 0.3)  # the PAY button
    place(sfx, es("door/opening"), S(I["enter"]) - 0.2, 0.2)  # Brett walks in
    place(sfx, es("phone/vibrate"), S(I["call"]) - 0.1, 0.35)
    for k in range(6): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(0.0, E(I["dying"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name in ("kidney1", "kidney1yt"):  # cues mirror video/src/kd/Film.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    for k in range(5): place(sfx, beat_, F("why", 0.35) + k * 0.6, 0.35)  # 3 days left
    place(sfx, impact(), F("scar", 0.42), 0.25)  # his panel lands
    place(sfx, es("car_engine/start"), S(I["truck"]) - 0.1, 0.18)
    for k in range(4): place(sfx, beat_, S(I["ivy"]) + k * 0.6, 0.35)  # the blood spreads
    for k in range(6): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(S(I["ivy"]) - 0.2, E(I["ivy"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name == "letters":  # cues mirror video/src/lt/Film.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_, buzz = es("heart/beat"), es("phone/vibrate")
    place(sfx, impact(), 0.0, 0.3)  # frame 1: the crowd has just heard it
    for at in (F("rent", 0.62) + 0.3, F("ask", 0.36), F("help", 0.14) + 0.2, F("help", 0.42), F("help", 0.68)): place(sfx, buzz, at, 0.3)  # a text lands
    for k in range(3): place(sfx, beat_, F("fall", 0.66) + k * 0.5, 0.35)  # your heart cracks
    place(sfx, whoosh(4.5), F("rain", 0.2), 0.03)  # rain
    for k in range(6): place(sfx, beat_, S(I["type"]) + k * 0.55, 0.32)
    place(sfx, impact(), F("mic", 0.66), 0.35)  # the room gets it
    place(sfx, swoosh(), S(I["wait"]) + 0.05, 0.3)  # the umbrella opens
    quiets = [(S(I["sent"]), E(I["sent"])), (S(I["type"]) - 0.1, F("mic", 0.46)), (F("mic", 0.86), E(I["knew"]))]
elif name == "texts1":  # cues mirror video/src/tx/Film.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_, buzz = es("heart/beat"), es("phone/vibrate")
    place(sfx, impact(), F("offer", 0.4), 0.2)  # his face
    place(sfx, thump(), F("text1", 0.93), 0.4)  # send
    for k in range(8): place(sfx, thump(), S(I["money"]) + k * 0.26, 0.2)  # the texts pile up
    place(sfx, impact(), F("money", 0.8), 0.22)  # for him
    place(sfx, buzz, F("phone", 0.62), 0.4)
    place(sfx, thump(), F("bet", 0.36), 0.3); place(sfx, buzz, F("bet", 0.76), 0.2)
    place(sfx, impact(), F("dump", 0.42), 0.2)
    for k in range(6): place(sfx, beat_, S(I["last"]) + k * 0.7, 0.32)
    for k in range(5): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(S(I["last"]) - 0.1, E(I["last"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name in ("dog1", "scholar1", "scholar2", "scholar2yt", "fire1", "quiz1", "mop1", "paint1"):  # night work 2026-12-27; cues mirror video/src/{nd,gs,fr,qz}/Film.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    air = np.convolve(np.random.default_rng(4).standard_normal(n + 400), np.ones(60) / 60, mode="same")[:n].astype(np.float32)  # low rush of air: rain, fire
    def bed(a, b, g):
        k = np.zeros(n, dtype=np.float32); k[int(a * SR):int(b * SR)] = 1
        sfx[:] += air * np.convolve(k, np.ones(int(0.3 * SR)) / int(0.3 * SR), mode="same")[:n] * g
    for k in range(5): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
    if name == "dog1":
        bed(0, F("mud", 0.5), 0.16); bed(F("kiss", 0.42), E(I["kiss"]), 0.16)
        place(sfx, thump(), S(I["mud"]) + 0.42, 0.5)
        for q in (0.45, 0.95): place(sfx, bell(0.4), F("mud", 0.5) + q, 0.12)
        place(sfx, whoosh(0.8), F("growl", 0.52), 0.3)
        for k in range(8): place(sfx, thump(), S(I["door"]) + 0.2 + k * 0.17, 0.22)
        place(sfx, whoosh(0.8), F("brother", 0.05), 0.2)
        quiets += [(S(I["door"]) - 0.2, E(I["door"])), (S(I["brother"]) - 0.1, E(I["brother"]))]
    elif name == "quiz1":
        place(sfx, whoosh(0.5), F("wrong", 0.56) + 0.25, 0.25); place(sfx, thump(), F("crush", 0.72) + 0.2, 0.5)
        for k in range(4): place(sfx, beat_, F("ask", 0.7) + k * 0.6, 0.3)
        place(sfx, thump(), S(I["wins"]) + 0.08, 0.5)
        for k, q in enumerate((0, 0.14, 0.28)): place(sfx, bell(0.4), F("wins", 0.36) + q, 0.12)
        place(sfx, whoosh(0.5), F("tape", 0.56) + 0.5, 0.2); place(sfx, thump(), S(I["him"]) + 0.08, 0.45)
        quiets += [(E(I["ask"]), S(I["wins"])), (S(I["dumb"]) - 0.1, E(I["dumb"])), (S(I["tell"]) - 0.1, E(I["tell"]))]
    elif name == "mop1":  # tray and lunch hit the floor, a slam per big word, the cart rolls in, the watch drops in the clip
        place(sfx, thump(), 0.02, 0.45); place(sfx, thump(), F("yes", 0.42), 0.45); place(sfx, thump(), F("fired", 0.18), 0.5)
        place(sfx, whoosh(0.8), F("kneel", 0.55), 0.18); place(sfx, thump(), F("know", 0.6), 0.25); place(sfx, thump(), F("watch", 0.62), 0.3)
        place(sfx, whoosh(0.7), S(I["cart"]), 0.25); place(sfx, thump(), F("film", 0.78), 0.35)
        for k in range(4): place(sfx, beat_, S(I["never"]) + k * 0.65, 0.3)
        place(sfx, es("plate/ceramic"), 0.03, 0.2); place(sfx, es("laugh/crowd"), F("know", 0.55), 0.1)  # everybody laughs, until you answer
        for k in range(3): place(sfx, es("gasp/breath", seed=k + 1), F("cart", 0.6) + k * 0.09, 0.16)
        place(sfx, es("metal/drop"), F("film", 0.78), 0.16)
        quiets += [(S(I["dont"]) - 0.1, E(I["dont"])), (E(I["know"]) + 0.05, S(I["kneel"]) - 0.1), (S(I["never"]) - 0.1, E(I["never"]))]
    elif name == "paint1":  # low fire under the yard shots, the frame hits the barrel, boots scrape, a slam per big word, the cloth drops
        bed(0, S(I["idea"]), 0.07); bed(F("idea", 0.62), E(I["burn"]), 0.12); bed(S(I["price"]), E(I["price"]), 0.14); bed(F("which", 0.45), E(I["which"]), 0.12); bed(S(I["vote"]), E(I["vote"]), 0.07)
        place(sfx, whoosh(0.6), F("burn", 0.58) + 0.45, 0.25); place(sfx, thump(), F("burn", 0.58) + 0.95, 0.4); place(sfx, thump(), F("boots", 0.56), 0.35); place(sfx, whoosh(0.5), F("proof", 0.9) - 0.3, 0.2); place(sfx, thump(), F("proof", 0.9), 0.5); place(sfx, thump(), F("idea", 0.3), 0.25)
        for q in (0.05, 0.4, 0.75, 1.1): place(sfx, whoosh(0.4), S(I["boots"]) + q, 0.15)
        place(sfx, thump(), F("price", 0.32), 0.45); place(sfx, whoosh(0.7), F("copy", 0.68) - 0.1, 0.22)
        for k in range(12): place(sfx, thump(), F("forget", 0.42) + 0.1 + k * 0.06, 0.12)  # 12 paintings, one by one
        for k in range(0, 11, 2): place(sfx, whoosh(0.35), F("vote", 0.42) + 0.3 + k * 0.12, 0.12)  # and 11 of them leave again
        place(sfx, es("splash/plunge"), F("proof", 0.9) + 0.02, 0.08); place(sfx, es("paper/ball"), F("burn", 0.58) + 0.9, 0.12); place(sfx, click(), F("nora", 0.24), 0.3)  # mud; the old photo
        for q in (0.35, 0.85, 1.35, 1.85): place(sfx, es("paper/ball"), S(I["all"]) - 0.1 + q, 0.1)  # one more bill in the jar
        place(sfx, es("water/sizzle"), F("vote", 0.82) + 0.25, 0.2); place(sfx, whoosh(0.8), F("vote", 0.82) + 0.2, 0.25)  # the corner catches fire
        quiets += [(E(I["all"]) + 0.05, E(I["copy"])), (S(I["which"]) - 0.1, F("which", 0.42))]
    elif name.startswith("scholar2"):  # the pen across your name, the letter lands, the kiss goes quiet; from the burgers on = scholar1
        place(sfx, whoosh(0.5), 0.02, 0.3); place(sfx, thump(), F("cross", 0.62), 0.35); place(sfx, whoosh(0.5), F("joy", 0.55), 0.2)
        place(sfx, thump(), F("kiss", 0.56), 0.35); place(sfx, whoosh(0.5), S(I["kept"]) + 0.1, 0.2)
        for q in (0.45, 0.62, 0.8): place(sfx, thump(), F("change", 0.12) + q, 0.22)
        for q in (0, 1.1): place(sfx, es("phone/vibrate"), S(I["calls"]) + q, 0.4)
        place(sfx, thump(), S(I["match"]) + 0.65, 0.35); place(sfx, thump(), F("match", 0.62) + 0.35, 0.35); place(sfx, thump(), S(I["under"]) + 0.3, 0.45)
        quiets += [(F("kiss", 0.5), E(I["kiss"]) + 0.1), (S(I["office"]) - 0.1, E(I["office"])), (S(I["under"]) - 0.1, E(I["under"]))]
    elif name == "scholar1":
        place(sfx, thump(), F("lying", 0.3), 0.4); place(sfx, whoosh(0.6), F("why", 0.6), 0.25)
        for q in (0.45, 0.62, 0.8): place(sfx, thump(), F("change", 0.12) + q, 0.22)
        for q in (0, 1.1): place(sfx, es("phone/vibrate"), S(I["calls"]) + q, 0.4)
        place(sfx, thump(), S(I["match"]) + 0.65, 0.35); place(sfx, thump(), F("match", 0.62) + 0.35, 0.35); place(sfx, thump(), S(I["under"]) + 0.3, 0.45)
        quiets += [(S(I["office"]) - 0.1, E(I["office"])), (S(I["under"]) - 0.1, E(I["under"]))]
    else:
        bed(0, F("cat", 0.36), 0.17); bed(S(I["knows"]), F("knows", 0.6), 0.17)
        for k in range(6): place(sfx, thump(), F("lying", 0.2) + k * 0.28, 0.26)
        place(sfx, whoosh(0.7), F("lying", 0.2), 0.3); place(sfx, thump(), F("lighter", 0.5) + 0.1, 0.4)
        for k in range(4): place(sfx, beat_, S(I["threat"]) + k * 0.7, 0.3)
        quiets += [(S(I["threat"]) - 0.1, E(I["threat"])), (S(I["hands"]) - 0.1, E(I["hands"]))]
elif name == "coach1":  # cues mirror KEYS in video/src/co/Film.tsx; the one-hand stop: quiet, dull crack +0.03 s, deep boom +0.1 s
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    hit1 = E(I["secret"]) + 0.2
    ha, hb, hc = (E(I[k]) + 0.14 for k in ("foot", "hook", "over")); hd = hc + 0.46; he = hd + 0.46
    bag = he + 0.38; catch = he + 1.79; swing = catch + 1.44; flick = swing + 0.55; slide = flick + 0.25; drop = slide + 0.78
    place(sfx, whoosh(0.4), 0.2, 0.25); place(sfx, thump(), 0.44, 0.3)  # the jab that stops at your nose
    place(sfx, whoosh(0.4), F("punch", 0.55) - 0.1, 0.2); place(sfx, whoosh(0.5), hit1 - 0.25, 0.25); place(sfx, thump(), hit1, 0.7)
    place(sfx, es("metal/drop"), hit1 + 0.3, 0.1); place(sfx, es("splash/plunge"), hit1 + 0.3, 0.14); place(sfx, thump(), F("clean", 0.62) + 0.24, 0.22)
    place(sfx, es("phone/vibrate"), S(I["night"]) + 0.3, 0.3); place(sfx, click(), S(I["left"]) - 0.1, 0.4)
    place(sfx, thump(), F("half", 0.3), 0.4); place(sfx, thump(), F("pays", 0.24), 0.45); place(sfx, thump(), F("pays", 0.58), 0.45); place(sfx, thump(), F("quits", 0.42) + 0.3, 0.45)
    place(sfx, whoosh(0.5), E(I["kid"]) + 0.3, 0.22)
    for h in (ha, hb, hc, hd, he): place(sfx, whoosh(0.35), h - 0.12, 0.42); place(sfx, thump(), h, 0.14)  # air only: he misses
    place(sfx, thump(), bag + 0.02, 0.6); place(sfx, impact(), bag + 0.08, 0.6)
    place(sfx, whoosh(0.4), catch - 0.16, 0.3); place(sfx, thump(), catch + 0.02, 0.65); place(sfx, impact(), catch + 0.1, 0.85)  # dull crack, then the boom
    place(sfx, whoosh(0.35), swing - 0.12, 0.45); place(sfx, thump(), swing, 0.15)
    for k in range(3): place(sfx, beat_, catch + 0.35 + k * 0.4, 0.3)
    place(sfx, whoosh(0.5), flick, 0.45); place(sfx, whoosh(0.9), slide, 0.3); place(sfx, thump(), slide + 0.45, 0.2)
    place(sfx, impact(), drop + 0.3, 0.45); place(sfx, es("splash/plunge"), drop + 0.32, 0.22); place(sfx, es("metal/drop"), drop + 0.3, 0.12)
    place(sfx, whoosh(0.4), F("clean2", 0.72) + 0.04, 0.22); place(sfx, thump(), F("clean2", 0.72) + 0.42, 0.25)
    for q in (0, 0.45): place(sfx, es("phone/vibrate"), F("calls", 0.52) + q, 0.5)
    for q in (0.02, 0.17, 0.32): place(sfx, thump(), E(I["calls"]) - 0.2 + q, 0.2)  # you run off
    for k in range(5): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.28)
    place(sfx, impact(), L[I["vote"]]["at"][15] + 0.52, 0.35)
    quiets = [(bag + 0.5, flick), (S(I["secret"]) - 0.1, hit1 - 0.05), (drop + 0.6, E(I["clean2"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name in ("lift", "auction", "party"):  # cues mirror video/src/nk/<name>.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    W = lambda k, i: L[I[k]]["at"][i]  # when word i is said (tts/wordtimes.py)
    beat_, buzz = es("heart/beat"), es("phone/vibrate")
    place(sfx, impact(), 0.0, 0.3)
    if name == "lift":
        place(sfx, hum(E(I["crazy"])), 0.0, 0.05)  # the shaft
        place(sfx, thump(), S(I["fact"]) + 0.05, 0.5)  # the bag lands on the scale
        for k in range(7): place(sfx, thump(), S(I["out"]) + k * 0.42, 0.22)  # rungs
        place(sfx, whoosh(1.0), W("holds", 5) + 0.2, 0.22)  # the slip
        for k in range(5): place(sfx, beat_, S(I["help"]) + k * 0.6, 0.32)
        place(sfx, whoosh(2.2), W("so", 6), 0.16)  # money down the shaft
        place(sfx, impact(), S(I["rain"]) + 0.15, 0.35)  # she has you
        quiets = [(S(I["prob"]) - 0.1, E(I["igo"])), (W("holds", 5), E(I["help"]))]
    elif name == "auction":
        for k in ("all", "five", "six", "eight", "nine"): place(sfx, swoosh(), S(I[k]) - 0.1, 0.22)  # paddles go up
        place(sfx, impact(), W("five", 6), 0.2)  # the crusher
        for k in range(9): place(sfx, thump(), W("wash", 10) + 0.2 + k * 0.16, 0.12)  # notes into the jar
        place(sfx, knock() * 0.5, S(I["sold"]) + 0.08, 0.7); place(sfx, impact(), S(I["sold"]) + 0.1, 0.35)  # the gavel
        place(sfx, whoosh(1.8), S(I["house"]) - 0.1, 0.08)  # the car rolls in
        place(sfx, thump(), W("house", 9) + 0.3, 0.3)  # the key lands
        for k in range(5): place(sfx, beat_, S(I["note"]) + k * 0.8, 0.28)
        place(sfx, whoosh(3.0), S(I["end"]) - 0.2, 0.06)  # the road
        quiets = [(S(I["took"]) - 0.1, E(I["took"])), (S(I["back"]) - 0.1, E(I["note"]))]
    else:
        for k in range(4): place(sfx, knock() * 0.5, S(I["three"]) + k * 0.5, 0.14)  # the clock
        place(sfx, buzz, S(I["msg"]) + 0.3, 0.3); place(sfx, buzz, F("msg", 0.6), 0.25)
        for k in range(8): place(sfx, thump(), W("views", 3) + k * 0.2, 0.16)  # viewers pour in
        place(sfx, whoosh(3.2), W("lights", 1), 0.07); place(sfx, whoosh(2.4), S(I["bus"]) - 0.1, 0.1)  # cars, then the bus
        place(sfx, impact(), S(I["band"]) - 0.1, 0.25)
        place(sfx, thump(), W("cancel", 6), 0.6)  # the door
        quiets = [(S(I["candle"]) - 0.1, E(I["dont"])), (W("cancel", 5), E(I["invited"]))]
elif name == "hear1":  # cues mirror video/src/nk/hear1.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    W = lambda k, i: L[I[k]]["at"][i]  # when word i is said (tts/wordtimes.py)
    beat_ = es("heart/beat")
    place(sfx, impact(), 0.0, 0.3)
    place(sfx, thump(), W("hook", 4), 0.35)  # his hand on the money box
    for k in range(6): place(sfx, thump(), S(I["raised"]) + 0.3 + k * 0.2, 0.12)  # notes into the box
    for k in range(4): place(sfx, beat_, W("love", 3) + k * 0.6, 0.3)
    place(sfx, knock() * 0.5, W("test", 1), 0.8)  # the clap
    place(sfx, impact(), W("test", 6) + 0.25, 0.4); place(sfx, thump(), W("test", 6) + 0.5, 0.3)  # the tray
    for k in range(6): place(sfx, beat_, W("test", 9) + k * 0.6, 0.3)
    place(sfx, whoosh(0.8), W("knew", 8), 0.16)  # the paper spins in
    place(sfx, thump(), S(I["car"]) + 0.35, 0.3)  # the empty box opens
    for k in range(6): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.25)
    quiets = [(S(I["cant"]) - 0.1, E(I["face"])), (S(I["lean"]) - 0.1, E(I["look"]))]
elif name == "mask1":  # cues mirror video/src/mk/Film.tsx; the crowd stays far under the voice, nothing at all under the first line but the punch
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    W = lambda k, word: L[I[k]]["at"][[x.lower().strip("?!.,") for x in L[I[k]]["text"].split()].index(word)]  # when a word is said
    beat_ = es("heart/beat")
    place(sfx, thump(), 0.25, 0.4); place(sfx, thump(), F("hook", 0.72), 0.3)  # you get hit twice
    place(sfx, thump(), W("fly", "hurt"), 0.3)  # he flicks your ear
    step = (E(I["wins"]) - S(I["wins"]) + 0.08) * 0.62 / 3
    for k in range(3): place(sfx, thump(), S(I["wins"]) - 0.08 + k * step + (0.26 if k else 0.06), 0.6)  # 3 men, 3 punches
    place(sfx, es("crowd/cheer"), S(I["wins"]) + 3 * step - 0.1, 0.1)
    place(sfx, swoosh(0.5), F("env", 0.12), 0.15)  # the envelope opens
    place(sfx, knock() * 0.5, F("bills", 0.4) + 0.2, 0.4)  # the mailbox flag
    place(sfx, whoosh(0.6), F("bank", 0.24), 0.2)  # he snatches it
    place(sfx, thump(), W("bookie", "bookie"), 0.4); place(sfx, whoosh(0.8), W("bookie", "loses"), 0.2)
    place(sfx, thump(), W("bookie", "key") + 0.05, 0.6); place(sfx, knock() * 0.5, W("bookie", "key") + 0.05, 0.4)  # her key on the table
    place(sfx, thump(), W("yours", "every"), 0.5)  # the stamp
    place(sfx, whoosh(0.6), W("nana", "hit"), 0.25)  # the bucket of water
    place(sfx, hum(1.6), S(I["cheat"]), 0.2); place(sfx, thump(), W("cheat", "foot") + 0.85, 0.6); place(sfx, thump(), S(I["count"]) - 0.56, 0.9)  # winding up; the glove; the floor
    for w_ in ("7", "8"): place(sfx, thump(), W("count", w_), 0.35)
    for k in range(6): place(sfx, beat_, S(I["eyes"]) + k * 0.62, 0.4)
    place(sfx, thump(), S(I["vote"]) + 0.2, 0.6)
    for k in range(3): place(sfx, knock() * 0.5, (W("vote", "and") + 0.03, W("vote", "week"), W("vote", "bets"))[k], 0.3)  # car, boat, ring
    quiets = [(S(I["eyes"]) - 0.1, E(I["wait"]) + 0.1)]
elif name in ("hotdog1", "forgot1"):  # cues mirror video/src/nk/<name>.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    W = lambda k, i: L[I[k]]["at"][i]  # when word i is said (tts/wordtimes.py)
    beat_ = es("heart/beat")
    place(sfx, impact(), 0.0, 0.3)
    if name == "hotdog1":
        for k in range(4): place(sfx, beat_, S(I["idea"]) + k * 0.5, 0.3)
        place(sfx, thump(), W("banana", 2), 0.45)  # it's a banana
        place(sfx, thump(), S(I["reg"]) + 0.15, 0.35)  # the drawer
        for k in range(4): place(sfx, knock() * 0.5, W("reg", 8) + k * 0.2, 0.2)  # the code
        place(sfx, es("door/opening"), W("reg", 10), 0.25)  # the safe
        for k in range(4): place(sfx, beat_, W("best", 1) + k * 0.45, 0.35)
        place(sfx, es("door/opening"), S(I["boss"]) - 0.25, 0.3); place(sfx, impact(), W("tape", 16), 0.3)  # she walks in; the bars
        quiets = [(S(I["please"]) - 0.1, E(I["please"])), (S(I["voice"]) - 0.1, E(I["kiss"])), (E(I["best"]), E(I["boss"]))]
    else:
        place(sfx, whoosh(1.2), S(I["bike"]), 0.12); place(sfx, thump(), W("bike", 2), 0.45)  # she falls
        place(sfx, whoosh(1.0), W("bike", 6), 0.12)  # the photos fly off
        place(sfx, thump(), W("gone", 3), 0.4)
        place(sfx, whoosh(0.8), W("not", 1), 0.12)  # his thumb slides away
        for k in range(5): place(sfx, beat_, W("safe", 3) + k * 0.6, 0.3)
        quiets = [(S(I["know"]) - 0.1, E(I["know"])), (S(I["safe"]) - 0.1, E(I["pen"]))]
    for k in range(6): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.25)
elif name in ("kidney2", "kidney2yt"):  # cues mirror video/src/kd/Film2.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    for k in range(5): place(sfx, beat_, F("stake", 0.1) + k * 0.6, 0.3)
    place(sfx, thump(), F("fall", 0.75), 0.5)  # you hit the ground
    for k in range(6): place(sfx, beat_, S(I["doc"]) + k * 0.7, 0.3)
    if name == "kidney2yt":  # the city gets crossed out, one head is left; the truck drives off
        for k in range(9): place(sfx, es("switch/lamp", seed=k + 1), S(I["match"]) + 0.12 + k * 0.17, 0.1)
        place(sfx, hum(1.0), F("vote", 0.24), 0.12)  # the monitor stops
        place(sfx, thump(), F("match", 0.42), 0.4); place(sfx, swoosh(0.7), F("keys", 0.68), 0.15)
    place(sfx, es("door/opening"), F("match", 0.62), 0.2)  # Brett walks in
    for k in range(7): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(E(I["fall"]) - 0.4, E(I["doc"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name in ("medal1", "twin1", "clock1", "deal1"):  # cues mirror video/src/sf/<film>.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    if name == "medal1":
        for a, b in (("medal", "medal"), ("eli", "got")):  # the fire, a low rumble
            d = E(I[b]) - S(I[a]) if a != b else 2.4
            place(sfx, flyby(d), S(I[a]), 0.22)
        place(sfx, impact(), F("prize", 0.05), 0.2); place(sfx, impact(), F("prize", 0.22), 0.2)  # medal, cheque
    if name == "twin1":
        place(sfx, thump(), S(I["lift"]) + 0.65, 0.5)  # the doors close
        for k in range(5): place(sfx, beat_, S(I["hand"]) + k * 0.8, 0.3)
        place(sfx, click(), F("bet", 0.2), 0.3)
    if name == "clock1":
        for k in range(int((E(I["me"]) - F("drop", 0.62)) / 1.0)): place(sfx, beat_, F("drop", 0.62) + k, 0.32)  # her clock runs
        place(sfx, es("car_engine/start"), S(I["ride"]) - 0.1, 0.18)
    if name == "deal1":
        place(sfx, thump(), F("take", 0.75), 0.35); place(sfx, whoosh(0.7), F("cut", 0.55), 0.3); place(sfx, thump(), F("paid", 0.5), 0.5)  # cheque, torn photo, stamp
    for k in range(6): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name in ("twinkd", "songkd"):  # cues mirror video/src/gk/<film>.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    if name == "twinkd":
        place(sfx, thump(), F("lift", 0.3), 0.5)  # the lift stops
        for k in range(5): place(sfx, beat_, S(I["hand"]) + k * 0.8, 0.3)
        place(sfx, click(), F("bet", 0.2), 0.3)
    else:
        for k in range(5): place(sfx, beat_, S(I["finger"]) + k * 0.6, 0.35)  # your finger over play
        place(sfx, click(), F("date", 0.55), 0.3)
    for k in range(6): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.3)
    quiets = [(S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name == "mirror":  # cues mirror video/src/mr/Film.tsx; soft and low, 16:9 long film
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    at_ = lambda k, n: L[I[k]]["at"][n]  # when word n is said
    beat_, chips, step = es("heart/beat"), es("chips/stack"), es("step/concrete")
    slap = lambda at: (place(sfx, es("punch/body"), at, 0.4), place(sfx, thump(), at, 0.3))
    slap(at_("o1", 4)); slap(at_("o4", 3)); place(sfx, es("door/opening"), S(I["o3"]), 0.18)
    place(sfx, es("splash/small"), at_("t2", 3), 0.3); place(sfx, es("splash/small"), S(I["t4"]) - 0.12, 0.45); place(sfx, es("plate/ceramic"), S(I["t4"]), 0.15)
    place(sfx, thump(), S(I["h5"]) + 0.12, 0.6); place(sfx, es("plate/ceramic"), S(I["h5"]) + 0.16, 0.2)
    place(sfx, es("coins/floor"), E(I["h6"]) - 0.5, 0.2); place(sfx, hum(E(I["h12"]) - S(I["h11"]) + 0.3), S(I["h11"]) - 0.1, 0.14)
    for k in range(4): place(sfx, step, S(I["b1"]) + 0.05 + k * 0.33, 0.25)
    for k, q_ in (("b2", 0.3), ("b7", 0.9)): place(sfx, es("coins/floor"), F(k, q_), 0.14)
    for q_ in (0, 2, 3): place(sfx, chips, at_("b4", q_), 0.25)
    place(sfx, es("coins/floor"), S(I["b8"]), 0.25); place(sfx, es("bag/drop"), at_("b8", 11), 0.25)
    roll = lambda a, b: place(sfx, flyby(b - a + 0.3), a, 0.16)  # the ball running round
    roll(S(I["c5"]), E(I["c5"])); roll(S(I["c6"]), E(I["c7"])); place(sfx, es("ball/bounce"), S(I["c8"]) - 0.1, 0.3); place(sfx, es("crowd/cheer"), S(I["c8"]) + 0.5, 0.12)
    for k, q_ in (("c7", 1), ("c9", 0), ("c9", 2), ("c11", 1), ("c11", 2), ("f1", 0), ("f1", 1), ("f9", 1), ("f16", 0), ("f16", 2), ("f16", 4)): place(sfx, chips, at_(k, q_), 0.3)
    roll(F("c11", 0.5), E(I["c11"])); place(sfx, es("ball/bounce"), E(I["c11"]), 0.3); place(sfx, es("gasp/breath"), S(I["c12"]) + 0.5, 0.15)
    for k in range(5): place(sfx, click(), S(I["k3"]) + 0.3 + k * 0.75, 0.3); place(sfx, beat_, S(I["k3"]) + 0.6 + k * 0.75, 0.25)
    for k in range(4): place(sfx, es("cloth/tear"), S(I["v1"]) + 0.15 + k * 0.28, 0.12)
    for k in range(3): place(sfx, step, S(I["v2"]) + k * 0.35, 0.3); place(sfx, thump(), at_("v10", 1 + k * 2), 0.4)
    place(sfx, es("stamp/press"), at_("v6", 15), 0.3); place(sfx, swoosh(0.5), at_("f3", 9) - 0.2, 0.2)
    place(sfx, es("switch/industrial"), F("f6", 0.4), 0.3)
    for k in range(3): place(sfx, beat_, S(I["f7"]) + k * 0.9, 0.35); place(sfx, click(), at_("f8", k), 0.4)
    roll(S(I["f8"]), F("f11", 0.33)); place(sfx, es("ball/bounce"), F("f11", 0.33), 0.35); place(sfx, es("ball/bounce"), at_("f11", 14) + 0.2, 0.4)
    place(sfx, es("crowd/cheer"), S(I["f12"]) + 0.5, 0.2); place(sfx, es("gasp/breath"), E(I["f14"]), 0.2); place(sfx, es("crowd/cheer"), at_("f16", 8), 0.2)
    for k in range(7): place(sfx, es("step/concrete", seed=k + 1), S(I["s1"]) + 0.1 + k * 0.55, 0.2)
    place(sfx, hum(S(I["s11"]) - S(I["s6"]) + 0.2), S(I["s6"]), 0.2); place(sfx, es("siren/pass"), S(I["s8"]), 0.1); place(sfx, hum(E(I["s9"]) - S(I["s9"])), S(I["s9"]), 0.12)
    for k in range(3): place(sfx, beat_, S(I["s5"]) + 0.2 + k * 0.8, 0.35)
    place(sfx, es("metal/drop"), S(I["s11"]) + 0.15, 0.3); place(sfx, smash(), S(I["s11"]) + 0.15, 0.2); place(sfx, es("water/pour"), S(I["s14"]), 0.2)
    for k in range(3): place(sfx, click(), at_("e10", k), 0.35)
    place(sfx, es("plate/ceramic"), E(I["e12"]) - 0.1, 0.2); place(sfx, es("splash/small"), E(I["e12"]) + 0.05, 0.35)
    quiets = [(S(I["h11"]) - 0.2, E(I["h13"])), (S(I["k3"]), E(I["k3"])), (S(I["f7"]) - 0.1, E(I["f7"])), (F("f11", 0.33), at_("f11", 14)), (S(I["s4"]) + 0.6, E(I["s5"])), (S(I["s11"]), S(I["s12"])), (S(I["e12"]) - 0.2, E(I["e12"]))]
elif name in ("will1", "jail1", "jail2", "blind1", "kidney3", "kidney3a", "kidney3b", "kidney4", "kidney4b", "theo1", "funeral1", "switch1", "maid1", "neck1", "debt1", "debt1yt"):  # cues mirror video/src/gk/{Will,Jail,Blind}.tsx and kd/Film{3,4}.tsx; soft and low
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat")
    ask = "vote" if "vote" in I else "end"  # kidney4 has no vote
    quiets = [(S(I[ask]) - 0.2, E(I[ask]) + 0.3)]
    if name == "will1":
        place(sfx, es("bag/drop"), F("out", 0.62) + 0.55, 0.3)  # your suitcase lands
        for k in range(4): place(sfx, click(), S(I["hour"]) + 0.2 + k * 0.5, 0.25); place(sfx, click(), S(I["clock"]) - 0.1 + k * 0.33, 0.3)  # the clock
        place(sfx, impact(), E(I["clock"]) - 0.12, 0.25)  # midnight
        place(sfx, flyby(E(I["letter"]) - F("letter", 0.3)), F("letter", 0.3), 0.2)  # the fire under the letter
        quiets.append((E(I["party"]), S(I["letter"]) + 0.2))
    elif name == "jail1":
        place(sfx, thump(), S(I["year"]) + 0.1, 0.45)  # the cell door
        place(sfx, es("door/opening"), S(I["wrote"]) - 0.1, 0.15)
        place(sfx, flyby(E(I["burn"]) - F("burn", 0.5)), F("burn", 0.5), 0.22)  # the letters burn
        place(sfx, click(), F("phone", 0.45), 0.35)  # the old phone turns on
    elif name == "jail2":
        at_ = lambda k, n: L[I[k]]["at"][n]  # when word n is said
        place(sfx, thump(), S(I["seen"]) + 0.1, 0.4)  # the cell door
        for k in range(5): place(sfx, es("step/concrete"), S(I["runs"]) + 0.1 + k * 0.28, 0.3)  # Dean runs
        place(sfx, thump(), at_("runs", 8), 0.35)  # the car
        place(sfx, thump(), at_("ten", 9), 0.55); place(sfx, es("metal/drop"), at_("ten", 9), 0.12)  # his cell door
        place(sfx, click(), at_("hug", 4), 0.35)  # the video runs on
        for k in range(3): place(sfx, beat_, S(I["money"]) - 0.9 + k * 0.5, 0.3)
        place(sfx, es("bag/drop"), S(I["money"]) + 0.2, 0.25)  # the money
        quiets.append((E(I["loser"]) - 0.1, S(I["money"]) + 0.1))
    elif name == "blind1":
        at_ = lambda k, n: L[I[k]]["at"][n]  # when word n is said
        place(sfx, swoosh(0.35), at_("thief", 1) - 0.2, 0.3)  # the camera jumps to your face
        place(sfx, swoosh(0.5), at_("money", 4) + 0.3, 0.25)  # the hand takes the last money
        place(sfx, click(), at_("vote", 15) + 0.06, 0.5); place(sfx, thump(), at_("vote", 15) + 0.06, 0.35)  # the handcuffs close
        place(sfx, es("bag/drop"), F("hand", 0.2), 0.25)  # the watch drops into your pocket
        place(sfx, thump(), F("door", 0.42), 0.45)  # the door shuts
        for k in range(3): place(sfx, beat_, S(I["blue"]) - 0.5 + k * 0.5, 0.3)
        quiets.append((F("door", 0.5), S(I["blue"]) + 0.15))  # silence before he sees you
        place(sfx, thump(), F("money", 0.5), 0.3)  # the empty safe
        for k in range(3): place(sfx, thump(), S(I["cops"]) - 0.25 + k * 0.3, 0.35)  # knocks
    elif name in ("kidney3", "kidney3a"):
        for k in range(4): place(sfx, beat_, F("walk", 0.6) + k * 0.6, 0.32)  # one hour left
        place(sfx, click(), F("blood", 0.75), 0.3)
        quiets.append((E(I["walk"]) - 0.3, E(I["blood"])))
    elif name == "theo1":
        place(sfx, click(), F("answer", 0.75), 0.35)  # you send it
        for k in range(6): place(sfx, click(), F("deal", 0.4) + 0.12 + k * 0.22, 0.2)  # the lie types itself
        for k in range(3): place(sfx, beat_, F("or", 0.72) + k * 0.5, 0.32)  # ten seconds
        for k in range(3): place(sfx, beat_, S(I["buzz"]) + k * 0.6, 0.35)
        for k in range(3): place(sfx, thump(), F("buzz", 0.85) + k * 0.16, 0.3)  # the phone buzzes
        quiets.append((F("buzz", 0.6), E(I["he"]) + 0.2))  # silence for the message and "Theo is alive"
    elif name == "funeral1":
        at_ = lambda k, n: L[I[k]]["at"][n]  # when word n is said
        for k in range(3): place(sfx, swoosh(0.22), at_("knife", 5) + k * 0.19, 0.2)  # the blade goes back and forth
        place(sfx, es("cloth/tear"), at_("knife", 8) - 0.05, 0.22); place(sfx, flyby(1.0), at_("knife", 8) + 0.1, 0.3)  # the rope, the fall
        place(sfx, thump(), at_("snow", 2), 0.5)  # you land in the snow
        for k in range(5): place(sfx, es("step/powder"), at_("snow", 4) + k * 0.34, 0.3)
        place(sfx, es("paper/ball"), S(I["will"]) + 0.05, 0.14); place(sfx, thump(), at_("will", 3), 0.4)  # the will, the amount
        for k in range(7): place(sfx, click(), at_("cond", 9) - 0.3 + k * 0.15, 0.3)  # seven nights
        for k in range(8): place(sfx, click(), S(I["wrote"]) + 0.05 + k * 0.13, 0.16)  # you type
        place(sfx, thump(), S(I["with"]) + 0.42, 0.35)  # the light in the window
        for k in range(3): place(sfx, beat_, at_("with", 5) - 0.1 + k * 0.45, 0.34)
        quiets.append((E(I["cond"]) + 0.1, at_("wrote", 5)))  # it gets quiet before you hear who wrote it
    elif name == "switch1":
        at_ = lambda k, n: L[I[k]]["at"][n]
        place(sfx, es("punch/body"), at_("punch", 12), 0.35); place(sfx, thump(), at_("punch", 12) + 0.02, 0.5)
        place(sfx, es("bag/drop"), at_("paid", 6) + 0.1, 0.22)  # the money
        place(sfx, swoosh(0.5), at_("paid", 10), 0.3)  # the babies change places
        for k in range(6): place(sfx, es("chips/stack"), at_("yours", 4) + k * 0.12, 0.12)  # 2 billion
        place(sfx, es("door/opening"), E(I["yours"]) + 0.05, 0.16)  # he is in the room
        for k in range(3): place(sfx, beat_, at_("mom", 4) - 0.2 + k * 0.45, 0.32)
        place(sfx, click(), at_("band", 9), 0.4)
        quiets.append((E(I["open"]) - 0.05, S(I["band"]) + 0.1))  # his own words back, in silence
    elif name == "maid1":
        at_ = lambda k, n: L[I[k]]["at"][n]
        for k in range(3): place(sfx, es("coins/floor"), at_("own", 6) + k * 0.4, 0.14)  # 808 million
        place(sfx, thump(), at_("clean", 0) + 0.12, 0.45); place(sfx, es("splash/small"), at_("clean", 0) + 0.14, 0.2)  # the cake hits the floor
        place(sfx, es("crowd/cheer"), S(I["house"]) - 0.1, 0.07)
        for k in range(3): place(sfx, beat_, at_("died", 1) - 0.1 + k * 0.5, 0.36)
        for q in (1, 3, 5): place(sfx, es("stamp/press"), at_("pay", q) - 0.05, 0.3)  # PAID BY YOU
        place(sfx, click(), at_("pay", 17), 0.35)
        place(sfx, es("switch/industrial"), at_("stop", 4), 0.32); place(sfx, thump(), at_("stop", 4) + 0.03, 0.4)  # lights out
        place(sfx, es("truck/reverse"), at_("stop", 8) - 0.1, 0.1)
        quiets += [(E(I["girl"]) - 0.05, E(I["died"]) + 0.35), (at_("stop", 1), at_("stop", 4))]  # "I did. She died." and: the music stops
    elif name == "neck1":
        at_ = lambda k, n: L[I[k]]["at"][n]
        place(sfx, es("thunder/distant"), 0.9, 0.14); place(sfx, es("thunder/roll"), at_("hand", 3) - 0.1, 0.2)
        for k in range(12): place(sfx, beat_, 0.5 + k * 0.62, 0.26)  # your heart, under the bed
        place(sfx, es("chain/rattle"), at_("hand", 9), 0.16)
        for k in range(4): place(sfx, click(), at_("hand", 15) + k * 0.19, 0.3)  # 1 2 3 4
        place(sfx, es("crowd/cheer"), S(I["look"]) - 0.1, 0.05)
        for k in range(4): place(sfx, thump(), at_("count", 1) + k * 0.19, 0.3)  # 1 2 3 4 again
        for k in range(3): place(sfx, beat_, S(I["eyes"]) - 0.1 + k * 0.6, 0.38)
        place(sfx, es("paper/ball"), at_("never", 2), 0.12)
        quiets += [(at_("last", 4), S(I["hand"])), (E(I["count"]) + 0.3, S(I["never"]))]  # her eyes close; "just like your mother"
    elif name in ("debt1", "debt1yt"):
        at_ = lambda k, n: L[I[k]]["at"][n]
        place(sfx, es("splash/small"), E(I["idiot"]) - 0.1, 0.12)
        place(sfx, es("rain/umbrella"), S(I["buried"]) - 0.1, 0.12); place(sfx, es("thunder/distant"), S(I["buried"]), 0.18)
        place(sfx, thump(), at_("debt", 3), 0.4)
        for k in range(3): place(sfx, es("chips/stack"), at_("month", 0) + k * 0.2, 0.12)
        place(sfx, es("night/crickets"), S(I["follow"]), 0.06)
        place(sfx, es("stamp/press"), at_("forgot", 7) - 0.05, 0.4); place(sfx, thump(), at_("forgot", 7) - 0.03, 0.45)  # DEAD
        for k in range(3): place(sfx, swoosh(0.2), at_("own", (9, 11, 12)[k]) - 0.1, 0.2); place(sfx, es("stamp/press"), at_("own", 15) - 0.05 + k * 0.12, 0.25)
        place(sfx, es("switch/industrial"), E(I["lights"]) - 0.22, 0.32); place(sfx, thump(), E(I["lights"]) - 0.2, 0.4)
        quiets.append((E(I["best"]) - 0.05, S(I["forgot"]) + 0.2))
    elif name == "kidney4b":
        W = lambda k, i: L[I[k]]["at"][i]
        for q in (10, 11): place(sfx, swoosh(0.2), W("neither", q) + 0.02, 0.22)  # both crossed out
        for k in range(4): place(sfx, click(), W("neither", 5) - 0.1 + k * 0.17, 0.25)  # the comments
        for k in range(3): place(sfx, beat_, S(I["what"]) + k * 0.45, 0.3)
        place(sfx, thump(), S(I["cuffs"]) + 0.05, 0.4)  # the handcuffs
        for a, b in ((W("spend", 6) - 0.2, E(I["end"]) + 0.6),):  # the sea: slow soft breath of low noise
            t = sec(b - a); x = np.convolve(rng.normal(0, 1, len(t)), np.ones(40) / 40, mode="same")
            place(sfx, x * (0.45 + 0.55 * np.sin(2 * np.pi * t / 4.2) ** 2) * np.minimum(1, np.minimum(t / 0.4, (b - a - t) / 0.4)), a, 0.16)
    elif name == "kidney4":
        for q in (3, 8): place(sfx, swoosh(0.2), L[I["said"]]["at"][q] + 0.05, 0.22); place(sfx, swoosh(0.2), L[I["said"]]["at"][q] + 0.21, 0.22)  # crossed out
        for k in range(4): place(sfx, click(), L[I["said"]]["at"][11] - 0.1 + k * 0.17, 0.25)  # the comments
        place(sfx, thump(), S(I["click"]) + 0.05, 0.4)  # the handcuffs
        for k in range(3): place(sfx, beat_, S(I["back"]) + k * 0.5, 0.3)
        place(sfx, thump(), F("stops", 0.28), 0.35)  # flatline
        quiets.append((S(I["stops"]) - 0.1, E(I["stops"]) + 0.3))
        for k in range(4): place(sfx, beat_, F("girl", 0.6) + k * 0.5, 0.35)  # your heart, in her
    else:
        for k in range(3): place(sfx, beat_, 0.1 + k * 0.45, 0.3)
        place(sfx, thump(), F("where", 0.5), 0.35)  # flatline
        place(sfx, es("car_engine/start"), S(I["thanks"]) - 0.1, 0.18)
        for k in range(5): place(sfx, beat_, S(I["ten"]) + k * 0.6, 0.32)
        place(sfx, thump(), F("match", 0.88), 0.35)  # the heart cracks
        quiets.append((S(I["match"]) - 0.1, E(I["match"])))
    for k in range(6): place(sfx, beat_, S(I[ask]) + k * 0.7, 0.3)
elif name in ("dog2", "dog2yt"):  # cues mirror video/src/dg/Film.tsx; soft and low, and never over a word that matters
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat"); bark = es("dog/bark"); wet = es("splash/plunge")
    def growl(d=0.7):  # a throat at 85 Hz, fluttering
        t = sec(d); x = np.sin(2 * np.pi * 85 * t + 2.2 * np.sin(2 * np.pi * 170 * t)) + 0.5 * np.sin(2 * np.pi * 255 * t)
        return x * (0.55 + 0.45 * np.sin(2 * np.pi * 27 * t)) * np.sin(np.pi * t / d) ** 0.6
    def scratch():  # one paw down a wooden door
        t = sec(0.16); x = np.convolve(rng.normal(0, 1, len(t)), np.ones(14) / 14, mode="same")
        return x * np.sin(np.pi * t / 0.16) * (0.6 + 0.4 * np.sin(2 * np.pi * 60 * t))
    place(sfx, wet, 0.0, 0.16); place(sfx, bark, E(I["drown"]) - 0.02, 0.3); place(sfx, wet, S(I["dived"]) + 0.5, 0.2)
    place(sfx, growl(), S(I["bucket"]) + 0.15, 0.2); place(sfx, es("water/pour"), F("bucket", 0.6), 0.35)
    place(sfx, es("paper/rip"), F("money", 0.55) + 0.6, 0.4); place(sfx, growl(0.5), F("money", 0.55) + 0.75, 0.16)
    place(sfx, wet, F("kiss", 0.42), 0.25)  # you, still in the water
    for k in range(6): place(sfx, scratch(), S(I["scratch"]) + 0.1 + k * 0.3, 0.2)
    place(sfx, es("door/creak"), S(I["found"]) - 0.35, 0.2); place(sfx, bark, F("found", 0.8), 0.22)
    place(sfx, es("siren/pass"), S(I["why"]) - 0.3, 0.07)
    place(sfx, growl(0.8), F("why", 0.42), 0.24)
    place(sfx, es("metal/drop"), S(I["hands"]) + 0.1, 0.14); place(sfx, growl(), S(I["hands"]) + 0.38, 0.28); place(sfx, bark, E(I["hands"]) + 0.02, 0.24)
    place(sfx, es("water/pour"), F("filmed", 0.18), 0.16); place(sfx, es("door/creak"), F("filmed", 0.52), 0.16)
    place(sfx, growl(0.6), F("vote", 0.3), 0.14)
    for k in range(5): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.28)
    quiets = [(E(I["hands"]) + 0.2, S(I["cam"]) + 0.1), (S(I["please"]) - 0.1, E(I["please"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
elif name in ("dog3", "dog3yt"):  # cues mirror video/src/dg/Film2.tsx
    I = {l["id"]: i for i, l in enumerate(L)}
    F = lambda k, f: S(I[k]) + (E(I[k]) - S(I[k])) * f
    beat_ = es("heart/beat"); bark = es("dog/bark"); wet = es("splash/plunge")
    def growl(d=0.7):  # a throat at 85 Hz, fluttering
        t = sec(d); x = np.sin(2 * np.pi * 85 * t + 2.2 * np.sin(2 * np.pi * 170 * t)) + 0.5 * np.sin(2 * np.pi * 255 * t)
        return x * (0.55 + 0.45 * np.sin(2 * np.pi * 27 * t)) * np.sin(np.pi * t / d) ** 0.6
    place(sfx, growl(), E(I["bribe"]) - 0.25, 0.16); place(sfx, es("paper/rip"), S(I["what"]) + 0.05, 0.12)
    place(sfx, es("switch/lamp"), F("voted", 0.78), 0.4)
    from scipy.signal import butter, sosfilt  # his own words, out of the TV
    a_, b_ = int(S(I["replay"]) * SR), int(E(I["replay"]) * SR); seg = sosfilt(butter(2, [260, 3600], "band", fs=SR, output="sos"), voice[a_:b_]); voice[a_:b_] = (seg * np.sqrt((voice[a_:b_] ** 2).mean() / max(1e-9, (seg ** 2).mean()))).astype(voice.dtype)
    place(sfx, wet, F("water", 0.2), 0.2); place(sfx, es("water/pour"), S(I["poured"]) + 0.12, 0.28)
    place(sfx, es("metal/drop"), F("could", 0.55), 0.14)
    place(sfx, es("metal/drop"), F("cuffs", 0.55), 0.3); place(sfx, bark, E(I["cuffs"]) + 0.02, 0.24)
    place(sfx, es("door/creak"), F("off", 0.5), 0.18); place(sfx, bark, F("runs", 0.55), 0.24)
    place(sfx, wet, S(I["made"]) - 0.2, 0.12); place(sfx, es("siren/pass"), S(I["far"]) - 0.2, 0.06)
    for k in range(5): place(sfx, beat_, S(I["vote"]) + k * 0.7, 0.28)
    quiets = [(E(I["rewind"]) + 0.1, S(I["replay"]) + 0.1), (S(I["kissed"]) - 0.1, E(I["kissed"])), (S(I["made"]) - 0.1, E(I["made"])), (S(I["vote"]) - 0.2, E(I["vote"]) + 0.3)]
if any(l.get("hit") for l in L):  # episodes made from 2026-12-02 on mark their dramatic lines
    hype_kit()
from scipy.signal import butter, sosfilt
sfx = sosfilt(butter(4, 2000, fs=SR, output="sos"), sfx).astype(np.float32)  # cut everything above ~2 kHz
if "--stem" in sys.argv:  # the effects alone, for the long cut (video/src/gl) to reuse
    sf.write(pub / "sfx.wav", sfx, SR)
sf.write(pub / "stem.wav", (voice + sfx).astype(np.float32), SR)  # voice + effects, no music: the long cut (tts/long.py) re-beds it
BEDS = {"hearthq": (104, [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [146.83, 174.61, 220.0], [164.81, 196.0, 246.94]]),  # Am F Dm Em
        "song1": (112, [[174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [146.83, 174.61, 220.0], [116.54, 146.83, 174.61]]),  # F C Dm Bb
        "medal1": (120, [[146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0]]),  # Dm Bb F C
        "twin1": (118, [[196.0, 246.94, 293.66], [164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [146.83, 185.0, 220.0]]),  # G Em C D
        "clock1": (100, [[130.81, 155.56, 196.0], [103.83, 130.81, 155.56], [116.54, 138.59, 174.61], [98.0, 123.47, 146.83]]),  # Cm Ab Bbm G
        "deal1": (108, [[220.0, 261.63, 329.63], [146.83, 174.61, 220.0], [196.0, 246.94, 293.66], [130.81, 164.81, 196.0]]),  # Am Dm G C
        "kidney1yt": (126, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [146.83, 185.0, 220.0]]),  # Em C G D: each version its own bed
        "kidney2": (126, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [146.83, 185.0, 220.0]]),  # Em C G D: each version its own bed
        "kidney2yt": (126, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [146.83, 185.0, 220.0]]),  # Em C G D: each version its own bed
        "will1": (110, [[146.83, 174.61, 220.0], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [116.54, 146.83, 174.61]]),  # Dm F C Bb
        "blind1": (114, [[146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0]]),  # Dm Bb F C
        "jail2": (112, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [220.0, 261.63, 329.63], [146.83, 185.0, 220.0]]),  # Em C Am D
        "jail1": (118, [[220.0, 261.63, 329.63], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [174.61, 220.0, 261.63]]),  # Am C G F
        "kidney3": (124, [[146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [174.61, 220.0, 261.63], [110.0, 138.59, 164.81]]),  # Dm Bb F A
        "theo1": (108, [[174.61, 220.0, 261.63], [146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [130.81, 164.81, 196.0]]),  # F Dm Bb C
        "funeral1": (96, [[130.81, 155.56, 196.0], [103.83, 130.81, 155.56], [155.56, 196.0, 233.08], [116.54, 146.83, 174.61]]),  # Cm Ab Eb Bb
        "switch1": (122, [[196.0, 246.94, 293.66], [146.83, 185.0, 220.0], [164.81, 196.0, 246.94], [130.81, 164.81, 196.0]]),  # G D Em C
        "maid1": (116, [[130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63]]),  # C G Am F
        "neck1": (100, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [220.0, 261.63, 329.63], [123.47, 155.56, 185.0]]),  # Em C Am B
        "debt1yt": (120, [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [164.81, 207.65, 246.94]]),
        "debt1": (120, [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [164.81, 207.65, 246.94]]),  # Am F C E
        "kidney4b": (116, [[174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [146.83, 174.61, 220.0], [116.54, 146.83, 174.61]]),  # F C Dm Bb: it ends well
        "kidney4": (112, [[146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0]]),  # Dm Bb F C
        "kidney3a": (128, [[164.81, 196.0, 246.94], [146.83, 185.0, 220.0], [130.81, 164.81, 196.0], [146.83, 185.0, 220.0]]),  # Em D C D
        "kidney3b": (120, [[164.81, 196.0, 246.94], [220.0, 261.63, 329.63], [130.81, 164.81, 196.0], [123.47, 155.56, 185.0]]),  # Em Am C B
        "twinkd": (118, [[196.0, 246.94, 293.66], [164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [146.83, 185.0, 220.0]]),  # G Em C D
        "songkd": (112, [[174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [146.83, 174.61, 220.0], [116.54, 146.83, 174.61]]),  # F C Dm Bb
        "kidney1": (126, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [146.83, 185.0, 220.0]]),
        "texts1": (112, [[174.61, 220.0, 261.63], [196.0, 246.94, 293.66], [164.81, 196.0, 246.94], [220.0, 261.63, 329.63]]),  # F G Em Am; kidney1 = Em C G D: each version its own bed
        "dog1": (118, [[196.0, 246.94, 293.66], [164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [146.83, 185.0, 220.0]]),  # G Em C D
        "scholar1": (100, [[130.81, 164.81, 196.0], [110.0, 130.81, 164.81], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]]),  # C Am F G
        "scholar2": (100, [[130.81, 164.81, 196.0], [110.0, 130.81, 164.81], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]]),  # C Am F G
        "scholar2yt": (100, [[130.81, 164.81, 196.0], [110.0, 130.81, 164.81], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]]),  # C Am F G
        "fire1": (122, [[146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0]]),  # Dm Bb F C
        "mop1": (108, [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66], [164.81, 196.0, 246.94]]),  # Am F G Em
        "paint1": (120, [[146.83, 174.61, 220.0], [130.81, 164.81, 196.0], [116.54, 146.83, 174.61], [110.0, 138.59, 164.81]]),  # Dm C Bb A
        "quiz1": (126, [[196.0, 246.94, 293.66], [164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [146.83, 185.0, 220.0]]),  # G Em C D
        "letters": (112, [[174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [146.83, 174.61, 220.0], [116.54, 146.83, 174.61]]),
        "lift": (120, [[146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [174.61, 220.0, 261.63], [110.0, 138.59, 164.81]]),  # Dm Bb F A
        "auction": (104, [[196.0, 246.94, 293.66], [146.83, 185.0, 220.0], [164.81, 196.0, 246.94], [130.81, 164.81, 196.0]]),  # G D Em C
        "coach1": (126, [[110.0, 138.59, 164.81], [123.47, 155.56, 185.0], [146.83, 185.0, 220.0], [164.81, 207.65, 246.94]]),  # A B D E: proud and bouncy, mask1 is the dark one
        "mask1": (128, [[164.81, 196.0, 246.94], [130.81, 164.81, 196.0], [146.83, 185.0, 220.0], [123.47, 155.56, 185.0]]),  # Em C D B: a fight
        "hotdog1": (124, [[146.83, 174.61, 220.0], [196.0, 233.08, 293.66], [116.54, 146.83, 174.61], [110.0, 138.59, 164.81]]),  # Dm Gm Bb A
        "forgot1": (100, [[174.61, 220.0, 261.63], [146.83, 174.61, 220.0], [116.54, 146.83, 174.61], [130.81, 164.81, 196.0]]),  # F Dm Bb C
        "hear1": (112, [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66]]),  # Am F C G
        "party": (116, [[130.81, 164.81, 196.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]])}  # C Am F G; letters = F C Dm Bb: each version its own bed
music = beat(n, *BEDS.get(name, ()))
if name == "mirror":  # a long film on one 4-chord loop gets tiring: each part its own tempo and chords
    Am, F_, C_, G_, Em, Dm, E_, Bb = [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66], [164.81, 196.0, 246.94], [146.83, 174.61, 220.0], [164.81, 207.65, 246.94], [116.54, 146.83, 174.61]
    for first, bpm, prog in (("t1", 116, [C_, Am, F_, G_]), ("h1", 92, [Am, F_, Dm, E_]), ("b1", 120, [Em, G_, Am, C_]), ("c1", 126, [Dm, Bb, F_, C_]), ("k1", 96, [F_, Am, Bb, C_]), ("v1", 100, [Dm, Bb, Am, E_]), ("f1", 112, [Am, Dm, F_, E_]), ("f12", 128, [C_, G_, Am, F_]), ("s1", 104, [F_, C_, G_, Am]), ("s4", 132, [Am, F_, Dm, E_]), ("s12", 100, [F_, C_, Dm, Bb]), ("e1", 116, [C_, F_, Am, G_])):
        a = int((S(I[first]) - 0.3) * SR); music[a:] = beat(n - a, bpm, prog)
# duck the music under speech, and drop it out for the quiet climax moments
speech = np.zeros(n, dtype=np.float32)
for l in L:
    speech[int(l["start"] * SR):int(l["end"] * SR)] = 1
kernel = np.ones(int(0.25 * SR)) / int(0.25 * SR)
speech = np.convolve(speech, kernel, mode="same")
level = 0.16 - 0.07 * speech  # louder, livelier bed (was 0.10 - 0.05 under the pad)
for quiet in quiets:
    a, b = int(quiet[0] * SR), int(quiet[1] * SR)
    level[a:b] *= 0.35
if not MIXED:  # nothing competes with the first line
    k = int(L[0]["end"] * SR)
    level[:k] *= 0.5; sfx[:k] *= 0.4
mix = voice + music * level + sfx
peak = np.max(np.abs(mix))
mix = limit(mix * 1.6, 0.85)  # about -15 LUFS: other people's reels are that loud, ours were -20
if not MIXED:  # self-check: nobody should have to strain to hear the first line
    db = [talk_db(voice, l) for l in L if l["text"]]
    k = int(L[0]["end"] * SR)
    clear = 20 * np.log10(np.std(voice[:k]) / np.std(music[:k] * level[:k] + sfx[:k]))
    print("first line %.1f dB, the others up to %.1f dB; %.1f dB above the music and effects" % (db[0], max(db[1:]), clear))
    onset = np.argmax(np.abs(voice) > 0.05) / SR
    assert onset < 0.3, f"the voice starts {onset:.2f} s in: cut the silence before the first word"
    assert db[0] >= max(db[1:]) + 1.5 and clear >= 8, "the first line must be the loudest and clearest of the video"
assert np.isfinite(mix).all()
sf.write(pub / "mix.wav", mix.astype(np.float32), SR)
print(f"mix.wav {n / SR:.1f}s, peak {peak:.2f}")

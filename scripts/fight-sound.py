"""Sound for a fight film: a low thud on every hit, air on every miss, a long boom on the last one. Nothing high (all under 1.5 kHz).
Usage: fight-sound.py out.wav seconds hits=2.1,3.5 misses=1.0 [ko=24.75]. Levels from research/ring-fight-study-2027-01-02.md: a hit is 20 dB louder than the air between hits."""
import sys, wave
import numpy as np
SR = 44100
def low(x, hz):  # everything above hz away
    f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(f / (1 + (q / hz) ** 6), len(x))
rng = np.random.default_rng(4)
def thud(f=70, d=0.28): t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (f * t + 2.2 * (1 - np.exp(-t * 30)))) * np.exp(-t * 15) + 2.2 * low(rng.normal(size=len(t)), 900) * np.exp(-t * 42)
def air(d=0.26): t = np.linspace(0, 1, int(d * SR)); x = low(rng.normal(size=len(t)), 1300); return (x - low(x, 250)) * np.sin(np.pi * t) ** 2
def boom(d=2.3): t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * (38 * t + 3 * (1 - np.exp(-t * 9)))) * np.exp(-t * 1.9) + 1.6 * low(rng.normal(size=len(t)), 420) * np.exp(-t * 3)
def mix(total, hits, misses, ko=None):
    out = low(rng.normal(size=int(total * SR)), 160) * 0.02
    for at, clip, g in [*((h, thud(62 + 14 * (i % 3)), 0.5) for i, h in enumerate(hits)), *((m, air(), 0.55) for m in misses), *([(ko, boom(), 0.62)] if ko else [])]:
        a = int(at * SR); n = min(len(clip), len(out) - a); out[a:a + n] += clip[:n] * g
    return out / max(1, np.abs(out).max() / 0.95)
if __name__ == "__main__":
    o = {k: [float(v) for v in vs.split(",")] for k, vs in (a.split("=") for a in sys.argv[3:])}
    x = mix(float(sys.argv[2]), o.get("hits", []), o.get("misses", []), (o.get("ko") or [None])[0])
    assert np.isfinite(x).all() and np.abs(x).max() <= 0.96
    with wave.open(sys.argv[1], "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())

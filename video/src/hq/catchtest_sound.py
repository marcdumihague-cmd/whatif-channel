"""Soft sound for src/hq/catchtest.tsx: steps get louder, go quiet BEFORE the touch, a dull crack just after it, the deep boom later. Writes video/public/catchtest.wav (run from the repo root: .venv-qwen/bin/python video/src/hq/catchtest_sound.py)"""
import numpy as np, soundfile as sf
R, D = 44100, 6.9; n = int(R * D); out = np.zeros(n); g = np.random.default_rng(3)
def low(x, f):  # one-pole low-pass, twice
    a = 1 - np.exp(-2 * np.pi * f / R)
    for _ in range(2):
        y = np.empty_like(x); v = 0.0
        for i, q in enumerate(x): v += a * (q - v); y[i] = v
        x = y
    return x
def put(at, x, v): i = int(at * R); m = min(len(x), n - i); out[i:i + m] += v * x[:m]
def thump(f=62, d=0.5, k=7): t = np.arange(int(d * R)) / R; return np.sin(2 * np.pi * f * t * (1 - 0.25 * np.minimum(t / d, 1))) * np.exp(-k * t) * np.minimum(t * 400, 1)
def noise(f, d, k): t = np.arange(int(d * R)) / R; x = low(g.standard_normal(len(t)), f) * np.exp(-k * t) * np.minimum(t * 300, 1); return x / np.abs(x).max()
def air(f, d): t = np.arange(int(d * R)) / R; x = low(g.standard_normal(len(t)), f) * np.sin(np.pi * t / d) ** 2; return x / np.abs(x).max()
def hit(at, v): put(at + 0.03, noise(1400, 0.25, 22), 0.35 * v); put(at + 0.1, thump(), 0.8 * v); put(at + 0.1, noise(260, 1.0, 4), 0.4 * v)
for i, at in enumerate([0.9, 1.06, 1.2, 1.33, 1.45]): put(at, thump(85, 0.16, 26), 0.16 + 0.07 * i)
put(1.05, air(500, 0.55), 0.22); hit(2.3, 1.0)                       # 1.6-2.3 = quiet
for i in range(6): put(2.98 + i * 0.13, thump(95, 0.1, 34), 0.2)      # his feet on the spot; 3.75-4.15 = quiet
put(4.12, air(700, 0.4), 0.45); hit(4.5, 0.95)
for i, at in enumerate([5.5, 5.62, 5.7, 5.78]): put(at, thump(120 - 8 * i, 0.12, 28), 0.3)
put(5.75, air(600, 0.3), 0.25)
sf.write("video/public/catchtest.wav", 0.8 * out / np.abs(out).max(), R)

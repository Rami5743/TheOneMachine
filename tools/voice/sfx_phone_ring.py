#!/usr/bin/env python3
"""A 1940s desk telephone ringing, synthesised (no recording, no licence to track).

The bell of the period (e.g. the Western Electric 302, 1937): a 20 Hz ringing current swings a
clapper between two steel gongs, so each gong is struck 20 times a second, the two alternating.
A struck gong is a sum of damped, inharmonic partials; the two gongs are tuned slightly apart.
Two short rings ("ring ring") of RING s, the second starting GAP s after the first ends.
    python3 sfx_phone_ring.py out.wav"""
import sys, wave
import numpy as np
SR, RING, GAP, TAIL, RATE = 48000, 0.55, 0.4, 0.25, 20.0
rng = np.random.default_rng(1942)
def gong(f0, dur):
    t = np.arange(int(dur * SR)) / SR
    # bell-like partial ratios with their own decay times and levels
    parts = [(1.00, 1.0, 0.45), (2.32, 0.55, 0.30), (3.86, 0.35, 0.18), (5.41, 0.22, 0.10), (6.93, 0.12, 0.07)]
    s = sum(a * np.exp(-t / d) * np.sin(2 * np.pi * f0 * r * t + rng.uniform(0, 6.28)) for r, a, d in parts)
    click = rng.normal(0, 1, len(t)) * np.exp(-t / 0.0015) * 0.6        # the clapper's hit
    return s + click
def ring(dur):
    n = int(dur * SR); out = np.zeros(n + SR)
    ga, gb = gong(1180.0, 0.6), gong(1325.0, 0.6)
    k, step = 0, 1.0 / (2 * RATE)
    while k * step < dur:
        g = ga if k % 2 == 0 else gb
        i = int(k * step * SR); amp = 0.85 + 0.15 * rng.random()
        out[i:i + len(g)] *= 0.55                                          # the clapper damps the ringing
        out[i:i + len(g)] += amp * g[:len(out) - i]
        k += 1
    rattle = np.sin(2 * np.pi * RATE * np.arange(len(out)) / SR) ** 8 * rng.normal(0, 0.03, len(out))
    env = np.ones(len(out)); fade = int(0.01 * SR); env[:fade] = np.linspace(0, 1, fade)
    out = (out + rattle) * env
    return out[:n + int(TAIL * SR)]                                        # let the last strikes ring out
def room(x):
    ir = np.zeros(int(0.35 * SR)); ir[0] = 1.0
    for d, a in ((0.013, 0.35), (0.021, 0.28), (0.034, 0.2), (0.052, 0.14), (0.081, 0.09)):
        ir[int(d * SR)] += a
    tail = rng.normal(0, 1, len(ir)) * np.exp(-np.arange(len(ir)) / (0.08 * SR)) * 0.05
    return np.convolve(x, ir + tail)[:len(x) + len(ir) // 2]
a, b = ring(RING), ring(RING)
x = np.concatenate([a, np.zeros(int(max(0.0, GAP - TAIL) * SR)), b])
x = room(x)
# soften the highest overtones a little, as a gong heard across a room
k = np.exp(-np.arange(24) / 6.0); k /= k.sum()
x = np.convolve(x, k, mode='same')
x = 0.9 * x / np.abs(x).max()
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
print(sys.argv[1], f'{len(x) / SR:.2f}s')

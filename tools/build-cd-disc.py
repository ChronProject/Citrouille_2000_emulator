"""Writes the audio disc in D:, drive/D/Track01.cda.wav to Track04.cda.wav: four short tunes made of
sine tones, 8-bit mono at 11025 Hz, so that CD Player has something to play. They are made
here and not recorded, so nothing is copied from anywhere.

Run it from the repository root: python tools/build-cd-disc.py
then run tools/build-disk.ps1 so that js/disk.js lists the files.
"""
import math, os, struct, wave

RATE = 11025
NOTE = {'C': 261.63, 'D': 293.66, 'E': 329.63, 'F': 349.23, 'G': 392.00, 'A': 440.00, 'B': 493.88,
        'c': 523.25, 'd': 587.33, 'e': 659.25, 'g': 783.99}


def tone(freq, secs, vol=0.6):
    n = int(RATE * secs)
    out = []
    for i in range(n):
        t = i / RATE
        env = min(1.0, i / (RATE * 0.01)) * math.exp(-2.2 * t / secs)
        s = math.sin(2 * math.pi * freq * t) + 0.3 * math.sin(4 * math.pi * freq * t)
        out.append(vol * env * s / 1.3)
    return out


def tune(notes):
    out = []
    for name, secs in notes:
        out += tone(NOTE[name], secs) if name else [0.0] * int(RATE * secs)
    return out


TRACKS = [
    # a rising and falling arpeggio
    [(n, 0.3) for n in 'CEGcgECEGcgEC'] + [('C', 0.8)],
    # a scale up and down
    [(n, 0.35) for n in 'CDEFGABc'] + [(n, 0.35) for n in 'cBAGFEDC'] + [('C', 0.9)],
    # a slow tune
    [('E', 0.6), ('G', 0.6), ('c', 1.2), ('B', 0.6), ('G', 0.6), ('E', 1.2), ('D', 0.6), ('F', 0.6),
     ('A', 0.6), ('G', 1.4)],
    # a short march
    [('C', 0.25), ('C', 0.25), ('G', 0.5), ('G', 0.25), ('G', 0.25), ('c', 0.5), ('e', 0.25), ('d', 0.25),
     ('c', 0.5), ('G', 0.25), ('E', 0.25), ('C', 0.9)],
]

os.makedirs('drive/D', exist_ok=True)
for i, notes in enumerate(TRACKS, 1):
    data = tune(notes)
    path = 'drive/D/Track%02d.cda.wav' % i
    w = wave.open(path, 'wb')
    w.setnchannels(1); w.setsampwidth(1); w.setframerate(RATE)
    w.writeframes(bytes(max(0, min(255, int(128 + 127 * s))) for s in data))
    w.close()
    print(path, os.path.getsize(path), 'bytes', round(len(data) / RATE, 2), 's')

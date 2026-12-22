# mix_ilan.py : narration (ElevenLabs, voice/satir/L*.mp3) at the seconds in story.js LINES, over a quiet bed:
# footsteps in the cold open (matching the walk cycle: one stride a second), a low pad, a faint pulse. Writes audio/mix.wav.
import numpy as np, subprocess, pathlib, re, wave, sys
SR = 48000; here = pathlib.Path(__file__).parent
src = (here / 'story.js').read_text()
DUR = int(re.search(r'DUR = (\d+)', src).group(1))
lines = [(m[0], float(m[1])) for m in re.findall(r"\['(L\d+)', ([\d.]+)\]", src)]
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)
N = DUR * SR; voice = np.zeros(N); missing = []
for lid, t0 in lines:
    f = here / 'voice' / 'satir' / f'{lid}.mp3'
    if not f.exists(): missing.append(lid); continue
    w = load(f); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * .11
    i = int(t0 * SR); voice[i:i + len(w)] += w[:N - i]
if missing: print('UYARI: eksik ses dosyaları:', ', '.join(missing), file=sys.stderr)
t = np.arange(N) / SR; rng = np.random.default_rng(3)
bed = np.zeros(N)
for f, a in ((55, .07), (110, .05), (164.8, .035), (220, .025)):                      # A minor, low and dark
    bed += a * np.sin(2 * np.pi * f * t + .4 * np.sin(2 * np.pi * .11 * t)) * (.6 + .4 * np.sin(2 * np.pi * .05 * t + f))
def step(amp):                                                                         # a soft footstep on pavement: low thud + a little click
    n = int(.22 * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * (70 + 40 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 26) + .25 * rng.standard_normal(n) * np.exp(-tt * 90)) * amp
k = 0
while True:                                                                            # contact moments of the walk cycle in sahne0.js: A = t*1.0, feet land at A = 1/4 and 3/4 of a cycle
    ts = (k // 2) + (.25 if k % 2 == 0 else .75); k += 1
    if ts > 33: break
    g = 1.0 if ts < 22 else max(0, 1 - (ts - 22) / 10)                                 # they fade as the fiction card comes up
    i = int(ts * SR); h = step(.5 * g); bed[i:i + len(h)] += h[:N - i]
bed *= np.clip(t / 3, 0, 1) * np.clip((DUR - t) / 4, 0, 1)
mix = voice + bed * .52
mix = mix / max(1, np.max(np.abs(mix)) / .89)
out = (np.stack([mix, mix], 1) * 32767).astype('<i2'); (here / 'audio').mkdir(exist_ok=True)
with wave.open(str(here / 'audio' / 'mix.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print('voice rms %.1f dB, bed rms %.1f dB (hedef: ~11 dB altında), peak %.2f' % (rms(voice[voice != 0]), rms(bed * .52), np.max(np.abs(mix))))

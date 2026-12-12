# mix_kalp.py : narration (ElevenLabs, voice/satir/L0x.mp3) placed at the seconds in story.js LINES, over a quiet bed:
# a heartbeat locked to the picture's own beat (70/min, lub-dub) and a low pad. Writes audio/mix.wav (48 kHz stereo).
import numpy as np, subprocess, pathlib, re, wave
SR = 48000; here = pathlib.Path(__file__).parent; DUR = 60
lines = [(m[0], float(m[1])) for m in re.findall(r"\['(L\d+)', ([\d.]+)\]", (here / 'story.js').read_text())]
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)
N = DUR * SR; voice = np.zeros(N)
for lid, t0 in lines:
    w = load(here / 'voice' / 'satir' / f'{lid}.mp3'); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * .11   # ~ -19 dBFS rms per line: even levels
    i = int(t0 * SR); voice[i:i + len(w)] += w[:N - i]
def thump(f0, f1, dur, amp):
    n = int(dur * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 16) * amp
bed = np.zeros(N); per = 60 / 70
for k in range(int(DUR / per) + 1):
    for off, f0, f1, amp in ((.034, 78, 46, .5), (.231, 66, 40, .32)):          # same moments as ortak.js beat(): bumps at .04 and .27 of the cycle
        i = int((k * per + off) * SR); h = thump(f0, f1, .35, amp)
        if i < N: bed[i:i + len(h)] += h[:N - i]
t = np.arange(N) / SR
for f, a in ((110, .05), (164.8, .035), (220, .03), (261.6, .02)):               # A minor, low and dark
    bed += a * np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * .13 * t)) * (.6 + .4 * np.sin(2 * np.pi * .07 * t + f))
bed *= np.clip(t / 2, 0, 1) * np.clip((DUR - t) / 2.5, 0, 1)                      # fade in and out
mix = voice + bed * .36
mix = mix / max(1, np.max(np.abs(mix)) / .89)
out = (np.stack([mix, mix], 1) * 32767).astype('<i2')
(here / 'audio').mkdir(exist_ok=True)
with wave.open(str(here / 'audio' / 'mix.wav'), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print('voice rms %.1f dB, bed rms %.1f dB, peak %.2f' % (rms(voice[voice != 0]), rms(bed * .36), np.max(np.abs(mix))))

from __future__ import annotations

import asyncio
import math
import os
import subprocess
import tempfile
import wave
from pathlib import Path

import edge_tts
import numpy as np
from pydub import AudioSegment
from scipy.signal import butter, lfilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "audio"
OUT.mkdir(parents=True, exist_ok=True)
SR = 48000
DURATION = 20.0
N = int(SR * DURATION)
VOICE = "hi-IN-SwaraNeural"

# Devanagari is used for natural Hindi pronunciation; the on-screen captions remain Roman Hinglish.
LINES = [
    ("रात के तीन बजे... पायल किसकी बजी?", 0.15, "girl"),
    ("दरवाज़ा तो मैंने अंदर से लॉक किया था।", 3.15, "girl"),
    ("बेटा... दरवाज़ा खोलो। मैं अम्मी हूँ।", 6.35, "creature"),
    ("आप मेरी अम्मी नहीं हो!", 10.20, "girl"),
    ("मैंने नीचे देखा... उनके पैर उल्टे थे।", 14.00, "girl"),
    ("फिर दरवाज़ा... खुद खुलने लगा।", 17.05, "girl"),
]

async def synthesize(text: str, path: Path, rate: str) -> None:
    communicate = edge_tts.Communicate(text=text, voice=VOICE, rate=rate, volume="+0%")
    await communicate.save(str(path))

def to_float(audio: AudioSegment) -> np.ndarray:
    audio = audio.set_channels(1).set_frame_rate(SR).set_sample_width(2)
    return np.asarray(audio.get_array_of_samples(), dtype=np.float32) / 32768.0

def bell_event(t: float, out: np.ndarray, gain: float = 0.14) -> None:
    start = int(t * SR)
    length = min(int(1.15 * SR), len(out) - start)
    if length <= 0:
        return
    x = np.arange(length) / SR
    env = np.exp(-x * 4.8)
    tone = (np.sin(2*np.pi*1420*x) + .62*np.sin(2*np.pi*1985*x) + .34*np.sin(2*np.pi*2670*x))
    out[start:start+length] += gain * env * tone

def thump(t: float, out: np.ndarray, gain: float = .24) -> None:
    start = int(t * SR)
    length = min(int(.42 * SR), len(out) - start)
    if length <= 0:
        return
    x = np.arange(length) / SR
    sweep = 54 - 20*x
    phase = 2*np.pi*np.cumsum(sweep)/SR
    env = np.exp(-x*13)
    out[start:start+length] += gain * env * (np.sin(phase) + .25*np.sin(2*phase))

def write_wav(path: Path, samples: np.ndarray) -> None:
    x = np.clip(samples, -1, 1)
    pcm = (x * 32767).astype("<i2")
    with wave.open(str(path), "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(pcm.tobytes())

async def main() -> None:
    voice_mix = np.zeros(N, dtype=np.float32)
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        for i, (text, start_s, kind) in enumerate(LINES):
            path = tmp / f"line_{i}.mp3"
            rate = "+18%" if kind == "girl" else "-8%"
            await synthesize(text, path, rate)
            clip = AudioSegment.from_file(path).set_channels(1).set_frame_rate(SR)
            if kind == "creature":
                # Lower the creature voice and leave a quiet delayed reflection.
                lowered = clip._spawn(clip.raw_data, overrides={"frame_rate": int(clip.frame_rate * .82)}).set_frame_rate(SR)
                clip = lowered - 1
                echo = (clip - 17)
                clip = clip.overlay(echo, position=145)
            samples = to_float(clip)
            start = int(start_s * SR)
            end = min(N, start + len(samples))
            if end > start:
                voice_mix[start:end] += samples[:end-start] * (0.88 if kind == "creature" else 0.96)

    # Original low drone and airy wind bed.
    rng = np.random.default_rng(20270101)
    t = np.arange(N, dtype=np.float32) / SR
    drone = .028 * (np.sin(2*np.pi*47*t) + .42*np.sin(2*np.pi*63*t))
    drone *= (0.78 + .22*np.sin(2*np.pi*.075*t))
    noise = rng.normal(0, 1, N).astype(np.float32)
    b, a = butter(2, 420/(SR/2), btype="low")
    wind = lfilter(b, a, noise).astype(np.float32)
    wind /= max(float(np.max(np.abs(wind))), 1e-6)
    wind *= .035 * np.clip(1 - t/6.2, 0, 1)

    payal = np.zeros(N, dtype=np.float32)
    for bell_t in (0.38, 1.55, 7.05, 8.48):
        bell_event(bell_t, payal, .12)

    heartbeat = np.zeros(N, dtype=np.float32)
    for beat_t in np.arange(10.1, 19.1, .68):
        thump(float(beat_t), heartbeat, .16)
        thump(float(beat_t + .16), heartbeat, .09)

    sting = np.zeros(N, dtype=np.float32)
    s0 = int(14.05 * SR)
    sl = min(int(.8 * SR), N-s0)
    sx = np.arange(sl)/SR
    sting[s0:s0+sl] += .16*np.sin(2*np.pi*(150-95*sx)*sx)*np.exp(-sx*4)
    sting[s0:s0+sl] += .08*np.sin(2*np.pi*720*sx)*np.exp(-sx*12)

    # Door groan: bowed low tone plus filtered roughness, fading into the cut.
    door = np.zeros(N, dtype=np.float32)
    ds = int(17.15*SR); dl = N-ds
    dx = np.arange(dl)/SR
    dnoise = rng.normal(0,1,dl).astype(np.float32)
    db, da = butter(2, [110/(SR/2), 520/(SR/2)], btype="band")
    dnoise = lfilter(db, da, dnoise).astype(np.float32)
    dnoise /= max(float(np.max(np.abs(dnoise))), 1e-6)
    denv = np.sin(np.clip(dx/2.85,0,1)*np.pi/2)**1.5
    door[ds:] = denv * (.035*dnoise + .045*np.sin(2*np.pi*(82+9*dx)*dx))

    mix = voice_mix + drone + wind + payal + heartbeat + sting + door
    # Small headroom; retain dynamics rather than aggressively normalising the horror contrast.
    peak = max(float(np.max(np.abs(mix))), 1e-6)
    if peak > .93:
        mix *= .93/peak
    wav_path = OUT / "horror-mix.wav"
    mp3_path = OUT / "horror-mix.mp3"
    write_wav(wav_path, mix)
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-i", str(wav_path),
        "-codec:a", "libmp3lame", "-b:a", "192k", str(mp3_path)
    ], check=True)
    print(f"Generated {mp3_path} ({DURATION:.1f}s), voice={VOICE}, peak={peak:.3f}")

if __name__ == "__main__":
    asyncio.run(main())

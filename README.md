# Hindi Horror 01 — 20s vertical horror short

A standalone project for producing a 20-second, 9:16 Hindi horror animation based on the uploaded **Horror Reel Style Guide**.

## Creative brief

- Format: 1080x1920, 30 fps, 20 seconds.
- Visual style: uncanny stylised 3D animation; dark old Indian village home at night.
- Hero: young Indian girl, red gharara / red dupatta, long black hair, expressive eyes.
- Creature: teal dupatta, long hair obscuring face, milky white eyes, wrinkled skin.
- Signature reveal: reversed feet, saved until the final beat.
- Palette: hero red #8F1D12; creature teal #0F5B63; deep night blue #0A1A33; lantern amber #E8912D; milky highlight #E8DCC3; shadow #05070D.
- Lighting balance: roughly 70% blue-black shadows, 20% warm amber, 10% red/teal accents.
- Camera/edit: close-ups dominate, hard cut every 2–3 seconds, slow push before reveal, slight handheld movement.
- Captions: bold white Roman Hinglish, black outline/shadow, lower third, short phrases.
- Audio: young, natural, frightened Hindi female narration; creature line as a quiet distorted whisper; low drone, night wind, payal, heartbeat, one sting, door creak. No song.

## Story beats

| Time | Beat | Visual |
|---|---|---|
| 0–3s | Hook | Girl hears payal at 3 AM |
| 3–6s | Strange detail | Locked door; shadow underneath |
| 6–10s | First glimpse | Figure in doorway, face hidden |
| 10–14s | Reveal | Milky eyes; girl realises it is not her mother |
| 14–17s | Twist | Tilt down to reversed feet |
| 17–20s | Cliffhanger | Door opens by itself; cut to black |

## Narration draft

Raat ke teen baje... payal kiski baji?

Darwaza toh maine andar se band kiya tha.

Phir Ammi ki awaaz aayi, "Beta, darwaza kholo."

Maine kaha, "Aap meri Ammi nahi ho!"

Maine neeche dekha... unke pair ulte the.

Darwaza khud khula... ab andar kaun tha?

## Production rules

1. Do not use the old Animated Shorts Kit's 2D cut-out character rig as if it were full 3D character animation.
2. Preserve the red-vs-teal identity code through every shot.
3. No gore, no daylight, no extra characters, no bright fully-lit creature reveal.
4. Build and inspect a low-resolution preview before final Full HD render.
5. Upload final MP4 and verification metadata as a GitHub Actions artifact.
6. Never report a successful render until the MP4 exists and its dimensions, fps, duration, and audio are verified.

## Rendering

The GitHub Actions workflow in `.github/workflows/render.yml` is intended to be manually triggered from the Actions tab after project dependencies and media assets are committed. It supports preview and Full HD runs.

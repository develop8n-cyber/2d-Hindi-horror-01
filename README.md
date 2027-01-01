# 2D Hindi Horror 01 — The Fake Ammi

A standalone 20-second vertical horror short inspired by the uploaded **Horror Reel Style Guide**.

## Output

- 9:16 vertical, 1080 × 1920, 30 fps, 20 seconds.
- Cinematic illustrated 2D/2.5D treatment with layered depth, slow pushes, expressive faces and hard cuts.
- Final MP4 produced by GitHub Actions, with a preview and media verification.

## Locked script

| Time | Performance | Spoken line |
|---|---|---|
| 0–3s | Girl, frightened whisper | Raat ke teen baje... payal kiski baji? |
| 3–6s | Girl, nervous | Darwaza toh maine andar se lock kiya tha. |
| 6–10s | Creature, low distorted whisper | Beta... darwaza kholo. Main Ammi hoon. |
| 10–14s | Girl, sudden fear | Aap meri Ammi nahi ho! |
| 14–17s | Girl, trembling | Maine neeche dekha... unke pair ulte the. |
| 17–20s | Girl, fading whisper | Phir darwaza... khud khulne laga. |

The voice track is synthesized in Hindi (Devanagari) for pronunciation. Captions are Roman Hinglish.

## Visual rules from the style guide

- Hero: young Indian girl, red gharara / red dupatta, long black hair, large expressive eyes.
- Creature: teal dupatta, hair over the face, milky-white eyes, aged skin.
- Signature reveal: reversed feet, shown only in the 14–17s beat.
- Palette: hero red `#8F1D12`; creature teal `#0F5B63`; deep night blue `#0A1A33`; lantern amber `#E8912D`; highlight `#E8DCC3`; shadow `#05070D`.
- Lighting balance: approx. 70% blue-black shadows, 20% warm amber and 10% red/teal accents.
- Close-up-heavy framing, slow push before reveal, light handheld movement.
- Captions: bold white Roman Hinglish with black outline/shadow in the lower third.
- Audio: Indian female Hindi TTS, lower echoed creature line, low drone, wind, payal, heartbeat, one sting and door groan. No music track.

## Rendering

The workflow `.github/workflows/render.yml` runs on pushes to `main` and can also be started manually from Actions. It synthesizes narration and original sound layers, renders a low-resolution preview, renders Full HD, checks duration/frame rate/dimensions/audio, and uploads MP4s as workflow artifacts.

The narration generator uses Edge TTS' online Hindi female voice `hi-IN-SwaraNeural`; a network connection is required in GitHub Actions. No API key is stored in the repository.

## Important scope note

This first pass is cinematic 2D/2.5D illustration, matching this repository's name. It is not a fully rigged 3D character animation. The PDF's story structure, character colour coding, camera rhythm and audio design are retained.

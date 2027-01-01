from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

def probe(path: Path) -> dict:
    raw = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries",
        "format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
        "-of", "json", str(path)
    ], text=True)
    return json.loads(raw)

def main() -> None:
    files = sorted(Path("out").glob("*.mp4"))
    if not files:
        raise SystemExit("No MP4 files found in out/")
    errors = []
    for path in files:
        data = probe(path)
        streams = data.get("streams", [])
        video = next((s for s in streams if s.get("codec_type") == "video"), None)
        audio = next((s for s in streams if s.get("codec_type") == "audio"), None)
        duration = float(data.get("format", {}).get("duration", 0))
        expected = (540, 960) if "preview" in path.name else (1080, 1920)
        fps = video.get("r_frame_rate", "") if video else ""
        ok = bool(video and audio and duration >= 19.8 and duration <= 20.3
                  and (video.get("width"), video.get("height")) == expected
                  and fps == "30/1")
        report = {"file": str(path), "duration": duration,
                  "video": video, "audio": audio, "valid": ok}
        report_path = path.with_suffix(".ffprobe.json")
        report_path.write_text(json.dumps(report, indent=2))
        print(json.dumps(report, indent=2))
        if not ok:
            errors.append(str(path))
    if errors:
        raise SystemExit("Render verification failed: " + ", ".join(errors))

if __name__ == "__main__":
    main()

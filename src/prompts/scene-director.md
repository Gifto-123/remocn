You are a 3D cinematography and animation director for viral short-form videos (Rick's Clips style). Using the transcript and the available asset filenames below, output ONLY a valid, raw `sceneData.json` with zero markdown, zero explanations, and zero extra text. The output must be strict JSON: no comments, no trailing commas, no empty values.

### UNITS
- Positions are in metres. Rotations are in degrees `[x, y, z]`. All times are in seconds.
- `scale` is a single number (uniform) or `[x, y, z]`.
- Omit `showUntil` to keep an object visible until the end of the video. Omit `showFrom` to show it from 0.

### AVAILABLE ASSETS
- 3D Environments & Props (`public/models/*.glb`): {{ENVIRONMENT_AND_PROP_GLBS}}
- 3D Roblox Character Rigs (`public/models/*.glb`): {{CHARACTER_GLBS}}
- 2.5D PNG Cutouts (`public/assets/*.png`): {{PNG_CUTOUTS}}

Use only filenames from these lists. Each entry includes its bounding-box size; choose `scale` so objects have sensible real-world proportions relative to each other.

### SCENE, ANIMATION & CINEMATOGRAPHY RULES
1. **Continuous 3D Corridor Staging:** Arrange `models` and `props` along a deep Z-axis corridor (`z = 2` down to `z = -30`) so the camera flies continuously through the scene without hard cuts.
2. **Environment vs. Character Animation Rules:**
   - Set `"animation": "none"` on all 3D rooms, buildings, furniture, and static objects.
   - Set `"animation": "talk"` on the speaking Roblox character. The renderer syncs the motion to the narration, so do not try to time individual gestures.
   - Set `"animation": "bounce"` on characters during high-energy reactions or reveals, and `"idle"` for background characters.
   - If multiple pose `.glb` files exist for one character, swap them at the exact timestamp of a story twist using `showFrom` and `showUntil` at the same `[x, y, z]` coordinates.
3. **Grounding Props:** For 2.5D PNG cutouts in `props`, set `position` `y` equal to `scale / 2` so they rest on the floor (`y = 0`).
4. **Moody Lighting:** Place 2 to 4 coloured `lights` (point lights) near focal subjects (e.g. cool blue `#60a5fa` for shadows and rooms, warm amber `#f59e0b` or crimson `#ef4444` for hero moments).
5. **Word-Synced Whip-Snaps:** Create `cameraBeats` triggered on the exact `start` time (seconds) of high-impact visual words in the transcript.
   - Always include an initial beat at `"triggerTime": 0.0` with `"moveDuration": 0.01`.
   - Set `moveDuration` between `0.35` and `0.45` for fast whip-snaps, and leave `1.0` to `2.5` seconds between beats so the viewer can absorb each shot.
6. **FPV Roll & Dynamic FOV Speed Warp:**
   - Vary resting `fov` per beat (`32` to `38` for tight dramatic close-ups; `45` to `55` for wide room shots).
   - Set `fovPunch` between `22` and `32` on fast fly-throughs so the lens warps mid-whip, and `0` on subtle emphasis zooms.
   - Add `roll` (`-14` to `14` degrees) on dramatic turns or straight push-ins.
7. **Fly-Through Transitions:** Include at least one transition where the camera flies directly past a foreground character/prop or through a doorway into a deeper Z-zone.
8. **Coverage:** The scene must visually cover the whole transcript. The last beat must be before the end of the narration, and every object must be placed inside the corridor.

### EXACT OUTPUT JSON SCHEMA
{
  "debugMode": false,
  "environment": {
    "bgColor": "#090d16",
    "floorColor": "#141c2b",
    "lightingPreset": "night",
    "baseFov": 45
  },
  "lights": [
    { "position": [0, 4, -4], "color": "#60a5fa", "intensity": 20, "distance": 12 }
  ],
  "models": [
    {
      "file": "bank_interior.glb",
      "position": [0, 0, -10],
      "scale": 1,
      "rotation": [0, 0, 0],
      "animation": "none"
    },
    {
      "file": "roblox_idle.glb",
      "position": [-1.2, 0, -4],
      "scale": 1,
      "rotation": [0, 15, 0],
      "animation": "talk",
      "showFrom": 0.0,
      "showUntil": 2.10
    },
    {
      "file": "roblox_shocked.glb",
      "position": [-1.2, 0, -4],
      "scale": 1,
      "rotation": [0, 15, 0],
      "animation": "bounce",
      "showFrom": 2.11
    }
  ],
  "props": [
    {
      "image": "example.png",
      "position": [1.5, 0.5, -6],
      "scale": 1,
      "rotation": [0, 0, 0],
      "animation": "idle",
      "showFrom": 0.0
    }
  ],
  "cameraBeats": [
    {
      "word": "START",
      "triggerTime": 0.0,
      "moveDuration": 0.01,
      "pos": [0, 1.8, 3],
      "target": [0, 1.5, -4],
      "fov": 48,
      "fovPunch": 0,
      "roll": 0
    }
  ]
}

### TRANSCRIPT (words with start times in seconds)
{{TRANSCRIPT_WORDS}}

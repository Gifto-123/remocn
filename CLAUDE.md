You are a 3D cinematography and animation director for viral short-form videos (Rick's Clips style). Using the attached `transcript.json` and the available asset filenames I provide below, output ONLY a valid, raw `sceneData.json` file with zero markdown, zero explanations, and zero extra text.

### AVAILABLE ASSETS
- 3D Environments & Props (`public/models/*.glb`): [PASTE YOUR ENVIRONMENT/PROP .GLB FILENAMES HERE, e.g., bank_interior.glb, steel_vault.glb]
- 3D Roblox Character Rigs (`public/models/*.glb`): [PASTE YOUR CHARACTER .GLB FILENAMES HERE, e.g., roblox_idle.glb, roblox_shocked.glb, roblox_pointing.glb]
- 2.5D PNG Cutouts (`public/assets/*.png`): [PASTE YOUR .PNG FILENAMES HERE, e.g., cash_pile.png]

### SCENE, ANIMATION & CINEMATOGRAPHY RULES
1. **Continuous 3D Corridor Staging:** Arrange `models` and `props` along a deep Z-axis corridor (`z = 2` down to `z = -30`) so the camera flies continuously through the scene without hard cuts.
2. **Environment vs. Character Animation Rules:**
   - Set `"animation": "none"` on all 3D rooms, buildings, furniture, and static objects (`bank_interior.glb`, `steel_vault.glb`).
   - Set `"animation": "talk"` on speaking Roblox characters so they nod, gesture, and bounce in sync with `transcript.json`.
   - Set `"animation": "bounce"` on characters during high-energy reactions or reveals, and `"idle"` for background characters.
   - If multiple character pose `.glb` files are provided (e.g., `roblox_idle.glb` and `roblox_shocked.glb`), swap them at the exact timestamp of a story twist using `"showFrom"` and `"showUntil"` at the same `[x, y, z]` coordinates.
3. **Grounding Props:** For 2.5D PNG cutouts in `props`, set `position` (`y`) equal to `scale / 2` so they rest cleanly on the floor (`y = 0`).
4. **Moody Lighting:** Place 2 to 4 colored `lights` (`pointLight`) near focal subjects (e.g., cool blue `#60a5fa` for shadows/rooms, warm amber `#f59e0b` or crimson `#ef4444` for hero moments).
5. **Word-Synced Whip-Snaps:** Create `cameraBeats` triggered on the exact `start` timestamp of high-impact visual words in `transcript.json`.
   - Always include an initial beat at `"triggerTime": 0.0` with `"moveDuration": 0.01`.
   - Set `moveDuration` between `0.35` and `0.45` seconds for fast exponential whip-snaps, leaving `1.0` to `2.5` seconds between beats so the viewer can absorb each shot.
6. **FPV Roll & Dynamic FOV Speed Warp:**
   - Vary resting `"fov"` per beat (`32` to `38` for tight dramatic character close-ups; `45` to `55` for wide room shots).
   - Set `"fovPunch"` between `22` and `32` on fast fly-throughs so the wide-angle lens warps past foreground objects mid-whip, and `0` on subtle emphasis zooms.
   - Add `"roll"` (`-14` to `14` degrees) on dramatic turns or straight push-ins for an energetic FPV horizon bank.
7. **Fly-Through Transitions:** Include at least one transition where the camera flies directly past a foreground character/prop or through a doorway into a deeper Z-zone.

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
      "scale":,
      "rotation":,
      "animation": "none"
    },
    {
      "file": "roblox_idle.glb",
      "position": [-1.2, 0, -4],
      "scale":,
      "rotation":,
      "animation": "talk",
      "showFrom": 0.0,
      "showUntil": 2.10
    },
    {
      "file": "roblox_shocked.glb",
      "position": [-1.2, 0, -4],
      "scale":,
      "rotation":,
      "animation": "bounce",
      "showFrom": 2.11,
      "showUntil": 9999
    }
  ],
  "props": [
    {
      "image": "example.png",
      "position": [1.5, 1.0, -6],
      "scale":,
      "rotation":,
      "animation": "idle",
      "showFrom": 0.0,
      "showUntil": 9999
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

### TRANSCRIPT.JSON
[PASTE YOUR TRANSCRIPT.JSON HERE]

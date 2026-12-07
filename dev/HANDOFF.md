# ZooMath: handoff notes for the next working session

## Current state (version 35, 7.12)
- **Zone 5, "שונית האלמוגים":**
  - Stations 61–75. `NZ` = number of map tiles (`PATHS.length`).
  - Assets: `img/map5.webp`, `img/st5.webp`.
  - Boss: `boss5` ("לווייתן מלך הים", end 75).
- **Sea animals:** dolphin, turtle, octo and seahorse were appended to `PRIZES` (indexes 10–13, `SEA0 = 10`).
  - `prz(k, L)` gives sea animals in zone 5 and land animals elsewhere. `bigFor` does the same for the big animals.
  - Assets per animal: `p_`, `an_w_`, `an_r_`, `snd/a_`.
- **Prize game "הצב שוחה הביתה":** id `turtle`, station 65.
  - Pick the pearl with the right answer and dodge jellyfish.
  - Assets: `pz_pearl`, `pz_jelly`, `snd/bubble`.
- **Placeholder:** `snd/m_zone5.mp3` is a copy of `m_zone3` until real reef music exists.

## Still to do (approved by Ilan on 7.12)
1. **Hebrew narrator (ElevenLabs).**
   - Voice: "Shani – Warm, Professional Hebrew" (`nuuc5IxOF8nXjwigOQWK`), model `eleven_v3`.
   - A numbers take already exists: flow `PoWSJAfRGT3qGN5GDDm2`, generation `E09mwYBsas5d25xQAa91`. It covers 0–20, the tens, the hundreds and 1000, separated by "…".
   - Still needed:
     - Vav-prefixed forms: ואחת…ותשע, ועשר…ותשע עשרה, ועשרים…ותשעים.
     - Words: "כמה זה", ועוד, פחות, כפול, חלקי.
     - Praise and retry lines, in gender-neutral wording.
   - Split each take on silences into `snd/v_*.mp3`, then add a narrator toggle (🗣️) next to the music/sound/vibration toggles.
2. **Reef music (ElevenLabs):** a looping underwater/tropical track that replaces `snd/m_zone5.mp3`.
3. **Meshy 3D:** dolphin, turtle, octopus and seahorse as 3D models. Render 360° turntable sprite strips for the collection, so kids can rotate an animal with a finger.
   - Budget: about 30 credits per model, 120 approved.
   - Sign in with `meshy auth login --device`.

These downloads need network access to `*.meshy.ai`, `*.elevenlabs.io` and `elevenlabsusercontent.com`. On 7.12 the session was blocked.

## Rules from Ilan
- Ask before adding anything new or spending credits.
- Patch both copies identically: `index.html` here and the artifact copy (slug `91b20a0f-9c42-465f-b118-ed35807a2edb`).

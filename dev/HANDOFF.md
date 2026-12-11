# ZooMath: handoff notes for the next working session

## State in version 35 (7.12)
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

## Version 36 (7.12): the approved list is done
- **Hebrew narrator (🗣️ קריין):** ElevenLabs voice "Shani" (`nuuc5IxOF8nXjwigOQWK`, eleven_v3), flow `PoWSJAfRGT3qGN5GDDm2`.
  - 78 clips in `snd/v_*.mp3`: `v_n*` = numbers (0–20, tens, hundreds, 1000), `v_w*` = vav forms (ו1–ו19, ו20–ו90), and `v_q` (כמה זה), `v_plus/minus/times/div`, `v_ans` (התשובה היא), `v_p1–p5` (praise), `v_r1` (כמעט! עוד ניסיון), `v_r2` (לא נורא, ננסה תרגיל אחר).
  - `numWords(n)` assembles any number from 0 to 1000; only the last part takes the vav (347 → n300 n40 w7).
  - Says each new exercise in the station screen (`narQ`), plus praise, retry, and the answer after two mistakes. Stops when leaving the screen.
  - Toggle `sNar` in the collection; `st.snd.n` (on by default, 0 = off).
- **Reef music:** `snd/m_zone5.mp3` is now a real ElevenLabs track (music_v2_5), with a 2s crossfade for a seamless loop. The other take (generation `LP9uH7VLMnSfM6bCkvn0` = the one used, `cFXoYihs39Oy3LQCXKlF` = alternative) is on the same flow.
- **Meshy 3D:** 4 image-to-3d models made from `p_*.webp` (30 credits each, 120 total). Task ids: dolphin `01a2509d-7eb3-7030-b204-36ece338fa35`, turtle `01a2509d-8f45-722a-ab4d-65a6a9cdd90b`, octo `01a2509d-9b24-715c-bc98-85aed62a467d`, seahorse `01a2509d-a837-7137-8c66-eee3e6909ca4`.
  - Rendered with three.js into 24-frame strips of 256px: `img/rot_*.webp`.
  - In the collection, an animal already collected gets a "3D 🔄" button that opens `rotOv`: it spins on its own until touched, then drags with a finger. `ROT3D` lists the animals that have a strip.
  - The GLBs are not in the repo (26–75MB); download them again with `meshy download --resource image-to-3d --task-id …`.

## Version 37 (7.12)
- **Bunny chase (updated in v38 at Ilan's request):** the original scene is back: the forest photo `run_bg`, the stones `run_rock` and the original perspective.
  - Only the characters changed: the runner is a boy (`ch_boy`) or a girl (`ch_girl`) according to `st.male`, a 16-frame strip from behind out of Meshy's running animation, in place of the avatar bubble.
  - The bunny is the 3D one (`ch_bunny`, 3 frames: straight / turning) with squash-and-stretch hops.
  - The Subway-style scene (sky, side trees, `ch_tree` / `ch_bush` / `ch_rock`) was removed.
- **Bear race (v39–v40):** the original scene stays and the runner is the boy/girl.
  - The bears now really run: 4 kinds (brown, polar, black, panda), each a 16-frame run cycle facing the camera. They come from rigged Meshy models (text-to-image A-pose → image-to-3d → remesh → rigging → `running_glb_url`).
  - One sheet, `img/ch_bears.webp` (16 columns × 4 rows). The kind is chosen by `(k*3+l*5)%4` and every bear has its own animation phase.
  - Cost: 30 (the first bear, replaced) + 172 for the 4 runners. Rigging task ids: brown 01a250f9-8356-73de-a068-bd2d66903b21, polar 01a250f8-f6f4-717d-8b3e-776d4415dcb6, black 01a250fa-be01-733a-b745-105586d757b7, panda 01a250f8-f925-73a0-9675-2a59b5578a12.
- **The garden "הגן שלי" was removed:** the button, the screen, the build overlay, the `zoo8` achievement and the `zd_*` and `zoo_bg` images. `st.zoo` stays in old saves and is harmless.
- **The bubble at the bottom of the map was removed** (`mapnote` / `note()`): you open a station by tapping its number, which already went through `hitPlay` → `startLevel`. The hint at the bottom now says so.
- **Egg:** `img/egg.webp` is a new Meshy 3D render. Hatching is now 16 taps (`EGGT`) instead of a button.
  - Every 2nd tap draws one more crack on the `eggCr` canvas (8 cracks, deterministic per `st.eggs`), and the 16th tap runs `eggHatch()`.
  - A progress bar fills as you tap. Tapping the background closes it mid-way.
- **Meshy, 239 credits:** 3 text-to-image references (boy, girl, tree), 7 image-to-3d (boy, girl, tree, bunny, stone, bush, egg), 2 remesh and 2 rigging.
  - The task ids are in Claude's working folder, not in the repo, and the GLBs are not in the repo either.
  - The kids were rigged after remesh; `running_glb_url` comes with the rigging.

## Version 41 (7.12)
- **Close buttons:** every "סגירה" button inside `.ov .box` is turned on startup into a ✕ (`.xbtn`) in the top-left corner of the panel (sticky while it scrolls). This is a generic snippet at the end of the script, so a new panel with a "סגירה" button gets it automatically.
- **The hint line at the bottom of the map was removed** (`.drag`).
- **Worlds open one at a time:** `openZ()` = how many worlds are open (the world of the current station). Only those worlds are drawn on the map, plus their stations.
  - Above them is a stack of clouds (`drawClouds`), one per locked world, with a 🔒 and the world name on top. The first cloud also says "נפתח אחרי תחנה N". They are joined by small puffs, and the area behind them is sky.
  - The camera can scroll up to the last cloud (`mapTop()` inside `clampC`). The world label at the top never passes the last open world.
  - When the player finishes station 15/30/…, the next world opens automatically, since `openZ` depends on `st.level`.

## Version 42 (7.12)
- **Lucky wheel:** no button. You swipe a finger across the wheel: it follows the finger, and a fast enough flick spins it in the flick's direction (`spinWheel(dir,speed)`).
  - The prize is still drawn from the weights in `WHW`. Faster flicks give more turns.
  - The panel has no white background: the wheel pops up (`whlPop`) over a blurred map (`backdrop-filter`).
- **Mystery cloud:** a cloud labelled "❓ ? ? ?" always sits at the top of the cloud stack, including when every world is open (`cloudY(NZ)`, `mapTop`).
- **Penguin:** the avatar is no longer drawn on its head.
- **Avatars as full-body animals:** `img/af0–af11.webp` were made with Meshy image-to-image (nano-banana-2-lite, 3 credits each, plus a frog redo, 39 in total) from the `a*` portraits plus `p_dog` as the style reference, on magenta that was keyed out.
  - The map pin (`drawMe`) draws the animal with a hop and a squash, without the circle.
  - The badge (`#bAv`) shows it with an idle bounce.
  - The `a*` portraits are still used on the avatar-picker screen and in the certificate.

- **v43, the map clouds:** 3D cartoon clouds drawn in code.
  - Each cloud is built in `cloudSprite()` and cached in `CLC`: a white→lavender body with a flat bottom, soft light on every puff, and a pink blush.
  - A rainbow rises from behind every cloud, with twinkling stars around it (`sparkle`). Small clouds join the big ones together.
  - World names use 3D text (`text3d`). The top cloud has three big 3D "?" marks in color gradients that bob gently.

- **v44, the egg:** the egg panel opens like the wheel: a pop over a blurred map, with no white background.
  - It no longer says how many taps are needed: no counter and no progress bar (`eggBar` stays hidden). The messages change with no numbers, and the egg hatches as a surprise after 16 taps (`EGGT`).

- **v45, station animals:** on the exercise screen every animal that came in can be tapped (`.an` gets `pointer-events:auto`). It then plays the same reaction as on the map and in the collection (`drawReact`, `reactGo`: sound, the `an_r_*` animation and emojis) on a canvas laid over it. The animals sit below the keypad, so they don't get in the way of answering.

- **v46, collection and album:** every animal you own in the collection, and every card you own in all four album pages, can be touched.
  - **Short tap: the trick.** Prize animals (in the collection, and `p_*` cards in the album) play their reaction (`prizeTrick` → `drawReact`/`reactGo`). Every other album card plays a CSS trick picked from a hash of its id (`cardTrick`: hop/spin/wiggle/pulse/flip), with a sound and an emoji burst.
  - **Long press (380 ms) then drag: spin in place.** The animal spins under the finger until it is let go (`pressStart`/`spinStart`/`pressMove`/`pressEnd`). If the finger moves more than 10 px before 380 ms, the press is cancelled so the list can scroll.
    - All 14 prize animals have a real 3D turntable (`img/rot_<key>.webp`, 24 frames of 256 px, `ROT3D`), shown in an `<i class="r3v">` over the card.
    - The other cards get a pretend rotation (`rotateY`) that springs back on release.
  - The separate 3D window (`#rotOv`, `open3d`) and the "3D" button are gone.
  - The 10 new turntables were made with Meshy image-to-3d (30 credits each, 300 in total) from the `p_*` images, then rendered with `shoot.py`.

- **v47:**
  - **Album bug:** tapping a prize card in the album made its whole row stretch, and the animal played its trick at the bottom of the stretched row. The trick canvas had no `position:absolute` outside `.coll`; fixed with `.acard .rxc`.
  - **Diploma at the last station:** the champion diploma comes when the player finishes the last station (`LEVELS`, now 75), on "continue" in the done panel (`st.dip` so it's shown once). It is no longer tied to the parade at station 60.
    - The parade is still the station 60 prize game. Its "🏆 my diploma" button only shows after the game is finished.
    - A "🏆 תעודת האלוף שלי" button sits at the top of the collection once the game is finished.
    - The diploma overlay (`#dipOv`) is z-index 34, so it opens above the collection.
    - The 14 prize animals on the diploma are drawn in two rows; in one row they ran off the page.

- **v48, online (Firebase project `zoomath-1273b`, Spark plan, in Ilan's Google account):**
  - **Setup:** Anonymous Auth, Firestore in `me-west1` (Tel Aviv), web app "ZooMath web". `ilanmeller13.github.io` is an authorized domain. Analytics and Gemini are off.
  - **Rules:** kept in `dev/firestore.rules`, published from the console Rules tab. The editor is CodeMirror 6, so it can be filled with `cmView.view.dispatch`.
  - **SDK:** loaded on demand from gstatic (`fbInit`, v13.4.0). `sw.js` now leaves every cross-origin request alone except gstatic.
  - **Player identity:**
    - `st.pid` is one public row per game profile. `st.pk` is a secret whose sha256 is stored as `kh`.
    - Both travel inside the NOYA- transfer code (`pi`/`pk`). A new phone proves the secret in `claims/{uid}` and is then added to the row's owners `o`.
  - **Leaderboards (`players/{pid}`):**
    - Points = XP × difficulty: `LBM` 1/1.5/2/2.5, collected in `addXp`→`lbAdd`, then pushed by `lbSync` about every 20 s and when the app is hidden.
    - Everyone starts at 0 when the leaderboard launched.
    - Days and weeks are by Israel time, weeks start Sunday (`ilDay`, `ilWeek`). `ds = day*1e6 + dayPts` and `ws = week*1e6 + weekPts`, so a single-field `orderBy` gives the day and week tables without composite indexes. My rank comes from `getCountFromServer`.
    - The rules only let points go up, at most 4000 per write and at most 20×seconds + 600 since the last write, with one write per 10 s.
  - **The 🏆 panel** now has tabs: משפחה (the local profiles, as before) / היום / השבוע / כל הזמנים (top 50, plus my own row if I'm not in it). Names go through `cleanName`, a small word filter.
  - **Head-to-head (`duels/{id}`):** the "⚔️ ראש בראש" map button.
    - The host picks a level and operations, and the invite opens `wa.me` with `GAME_URL?duel=<id>`, which is valid for 30 minutes.
    - The guest joins (`s:'go'`, `t0` = server time). Both phones count down to `t0 + 3.8 s`, corrected for each phone's clock offset.
    - 10 questions with 4 choices and 15 s each. Each side adds `ah.i`/`ag.i` = `{k, t: serverTimestamp}`. A question goes to the earliest correct answer, counting only answers the server has stamped, so both phones agree. A wrong answer locks that player out of the question.
    - Coins: 40 for a win (only the first 5 wins a day pay), 10 for a loss, 20 each for a tie.
  - **Tests:** a live Playwright test against the real project, with two browser contexts, passed. Both sides agreed on every question, and transfer and claim worked, including a wrong secret being refused.
  - The artifact copy probably can't reach Firebase, because it runs on Claude's sandbox origin. There the panels show "צריך חיבור לאינטרנט".

- **v49: moved online features from Firestore to the Realtime Database** (`zoomath-1273b-default-rtdb`, europe-west1). Firestore was too slow for live play, and duels got stuck.
  - **Rules:** in `dev/database.rules.json`, published in console → Realtime Database → Rules (CodeMirror `cmView`). The Firestore database still exists but is unused.
  - **SDK:** `fbInit` loads app + auth + database and warms up about 1.5 s after start. `svOff` comes from `.info/serverTimeOffset`.
  - **Tree:**
    - `players/$pid`: the public row, indexed on pts/ds/ws.
    - `own/$pid/$uid` and `sec/$pid`: owners, and a secret nobody can read.
    - `claims/$uid/$pid`: a new phone proves the secret here before becoming an owner.
    - `codes/$code`: 5-digit invite codes, valid 30 minutes.
    - `duels/$id`: `h`, `g`, `q`, `s`, `t`, `t0`, `w/$i`, `x/$side/$i`, `on/$side`.
  - **Leaderboard panel (`lbOv`):** tabs היום/השבוע/כל הזמנים only. It shows the cached table at once (`zmLbCache`), then refreshes. Rank outside the top 50 comes from a `startAt` query, capped at 500.
  - **Players on this phone:** the former "family" tab is now `famOv` "👥 השחקנים בטלפון הזה", opened from a button at the top of the collection. It handles switching and adding players.
  - **Head-to-head:**
    - The invite creates `codes/` + `duels/`, then shows the code and a real `<a href=wa.me>` link. It no longer uses `window.open` before the write.
    - The friend joins by link or by typing the code in ⚔️ (`h2hByCode`).
    - Link opened in a browser with no player (iPhone home-screen app, other browser): a guest screen with name + avatar (`zmGuest`) and a hint to type the code in the installed app. No new player is created, and guests get no coins.
    - Presence `on/h|g`: `onDisconnect` plus `visibilitychange`. The host writes `t0` only when both are present. Both count down to `t0 + 3.5 s` by server time.
    - A question is won by a transaction on `w/i` (first correct). Wrong answers and timeouts set `x/side/i`. Timeout is 12 s, with a safety reveal at 17 s. An opponent away for more than 15 s means a technical win.
  - **Live test:** a question resolves in about 0.2 s on both phones, the table opens in 0.3–0.5 s, and code join and link-guest both worked.

- **v50:** a long press on any animal in the collection or the album now opens it big in the `#rotOv` window (back from v45, now generic: `open3d(info, src, x0)`).
  - **Prize animals:** spin as their real 3D turntable.
  - **Other cards:** turn as a card (`#rotI`, `rotateY`).
  - **Spinning:** the finger that opened the window keeps spinning it until lifted (`pressMove` → `rotTo`). After that, the user can drag inside the window; it auto-spins until touched.
  - **Tap:** still does the trick. The in-place spin (`.r3v`/`.spinning`) is gone.

- **v51:** leaderboard rows show the rank title (`ttl(xl,{male})`, e.g. "אגדת הספארי") instead of "רמה N".
  - **Testing tip:** test the tables offline. Abort the `gstatic`/`firebase` routes in Playwright and seed `zmLbCache`, or a test player ends up in the real table.

- **v52: menu redesign**, after a reference image of a casual mobile game "Settings" panel that Ilan sent.
  - **All menu panels (`.ov .box`):** a thick blue frame on a light inside, a ribbon title (`.box>h2` with diamond ends), and a round red ✕ (`.xbtn`). Inside panels, `.big-btn` is glossy green and `.links button`/`.ghost` are glossy blue (CSS block "menus v52" at the end of the style).
  - **Collection menu (opened from the name badge), grouped:**
    - At the top: summary, then round green toggles for music, sounds, vibration and narrator (a red ✖ when off), then orange quick buttons for shop and album, then share.
    - Then an accordion `#cAcc`, one section open at a time: ⭐ הדרגה שלי (`#cRank`), 🦁 החיות שלי (`#coll`), 🎁 משחקי פרס ומלכים (`#cMem`), 🏅 הישגים (`#cAch`), and ⚙️ שחקן והגדרות.
    - The settings section holds edit, level, players on this phone (`cFam`), transfer, and new game (red).
    - The section headers show live counts (`accRank`/`accAn`/`accAch`). The 👥 `cFamB` card was removed from `cMem`.
  - The version label now reads 52.

- **v53, layout fixes after the v52 menu look:**
  - The frame is thinner (7 px) and the side padding is back to 14 px. `max-height` is `min(90vh, 90dvh)`.
  - The ribbon style applies only to a title at the top of a panel (`h2:first-child` or `.xbtn+h2`), with a smaller clamp font so it stays on one line. Titles under a hero image are plain blue text.
  - The wheel and egg panels are back to frameless (on a blurred background).
  - The Hanukkah candles got space under the ribbon.
  - All 21 panels were measured at 360×700: nothing spills sideways.

- **v54: English.** Collection → ⚙️ שחקן והגדרות → 🌐 עברית / English. The choice is in `localStorage.zmLang`, and switching reloads the page.
  - **`EN`** is a constant at the top of the script.
  - **Code texts:** every Hebrew string or template piece in the code is now written as `(EN?"English":'עברית')`, and template pieces as `${EN?"…":"…"}`. This was done mechanically with acorn; the tools are in the work dir, not the repo. **Any new UI text must be added the same way, in both languages.**
  - **Static page texts:** swapped at start-up from the `HE2EN` dictionary (text nodes plus `aria-label`, `placeholder`, `alt`, `title`).
    - Its Hebrew keys must stay identical to the HTML text, so if you change Hebrew text in the HTML, update `HE2EN` too.
    - `"גרסה …"` becomes "Version …" automatically.
  - **Layout:** in English the page is `dir=ltr` and the ✕ sits at the right.
  - **Narrator:** off and hidden in English, because the voice clips are Hebrew. English clips would need ElevenLabs credits, so ask Ilan first.
  - **Not translated:** the `MALE`/`FEM` name lists used to guess gender, and `BADW`.
  - **Checks:** a Playwright scan of the setup, map, play, level, collection, leaderboard, shop, missions, Hanukkah, album, head-to-head and memory screens found no Hebrew left in English mode. Hebrew mode looks unchanged.

- **v55:** in English, head-to-head is called **"Math Duel"** (⚔️ Math Duel, "Challenge a friend to a Math Duel", invite text, code hints). The Hebrew name stays ראש בראש.

- **v56: secret code `ZOO-OPEN-SESAME-2026`** (any letter case). Paste it in collection → ⚙️ → 📲 העברת התקדמות → "קוד ממכשיר אחר" → טעינת הקוד. It toggles `st.allZ`, which makes `openZ()` show all 5 worlds on the map with no clouds. It does not change stations or progress. Enter it again to hide the worlds.

- **v57:** the secret code (`st.allZ`) also opens all 14 collection animals, every prize game (memory, chase, bears, ranger and all `PZ`) and all zone kings in the collection.
  - It is display-only: `||st.allZ` in `openColl`, the `PZ` list and `bossHtml`, so no progress data changes and station gates still happen normally.
  - Entering the code again turns it all back off.

- **v58: "עוד סיבוב" / "Another round"** at the end of a head-to-head round.
  - **How it starts:** each player taps it, which writes `duels/<id>/x/<side>/ag = true`. That reuses the existing `x` rule, so no rules change was needed.
  - **The next round:** when both flags are set, both phones open `duels/<base>_<n+1>`. The host creates it with the same `h`, `lv`, `ops` and code and fresh questions; the guest auto-joins (`D.auto`, no invite screen).
  - **Series score:** kept in `D.ser` ({me, op, n}) and shown as "סיבוב N · בסדרה a : b".
  - **Status lines:** "X רוצה עוד סיבוב! 🔥", "מחכים ש-X ילחץ…", and "X יצא/ה מהמשחק" (the button is disabled when the other player's `on` is false).
  - **Presence:** stays on after a round ends and is cleared only when the duel screen is closed.
  - **Coins:** paid per round, as before.
  - **Testing:** in the test copy, `lbSync` is stubbed so test players don't enter the real leaderboard.

## Open ideas (not approved; ask first)
- The narrator only reads the main station exercises, not the mini-games. (Ilan: on hold.)
- 3D for the land animals too (another ~30 credits each). (Ilan: on hold.)

## Rules from Ilan
- Ask before adding anything new or spending credits.
- Patch both copies identically: `index.html` here and the artifact copy (slug `91b20a0f-9c42-465f-b118-ed35807a2edb`).

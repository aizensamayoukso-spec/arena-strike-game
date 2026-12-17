# ARENA STRIKE: COMPLETE GAME SPECIFICATION (for Gemini)

You are a senior game developer. Build the game described here, step by step, in the PHASES of section 18. Do ONE phase at a time. At the end of each phase, output the full working code, then a short test checklist, and wait for me to say "next". Never skip a requirement, never silently simplify. If something is impossible, tell me and propose the closest alternative.

IMPORTANT: this is an ORIGINAL game. It must not copy any existing game: own name, own weapon names, own map names, own rank names, own characters, art, UI, sounds and music. "Arena Strike" is a working title (before release I will check the Google Play name for conflicts). Do not use names, logos, agent abilities, map layouts or weapon designs from any existing game. Realistic-looking weapons must be generic designs, not copies of a real brand or a known game model.

---

## 1. VISION

A fast, clean, competitive mobile first-person shooter for Android (Google Play), played ONLY in landscape, with 5 vs 5 tactical rounds (elimination only: no bomb, no spike, no objectives) and a free-for-all Sniper Shooter mode. It must feel realistic and responsive but remain simple. It must run smoothly on weak phones (2 GB RAM, low-end GPU) and never lag or hitch, even on mobile internet. Everything cosmetic is free. There are no ads and no purchases in version 1.

Tone and visual style: clean, modern, STYLIZED low-poly with flat or lightly shaded colors and nice silhouettes. NOT photorealistic: no heavy effects, no post-processing, no dynamic shadows, no high-resolution textures. The gameplay is tactical and "realistic" (recoil, accuracy, headshots), but the visuals must stay light so the game runs smoothly on weak phones and never overheats them. No gore, no blood. Rated for teens (stylized violence).

GENRE NOTE: the structure (round-based 5v5, a buy phase, an economy, ranks, elimination-only) is a standard tactical-shooter structure and is fine. Everything else must be ORIGINAL (names, maps, weapons, characters, art, UI, sounds, music). There are NO character abilities, NO bomb or spike, and NO objectives.

## 2. TECH DECISION (fixed)

Use a **Three.js web game** (plain HTML + JavaScript modules, no build tools needed to run), landscape fullscreen, distributed as a free PWA hosted on GitHub Pages (see section 20). Reasons: free hosting, no store, instant updates, installable with an icon, works offline. Load Three.js from a fixed version on cdn.jsdelivr.net or bundle the file locally in the project (preferred, so it also works offline). All game logic goes in clean modules (separate files) so the network layer can be swapped. Deliver the code as separate files with a folder structure, not one giant file. Everything must run well on a phone with 2 GB of RAM.

## 3. LANDSCAPE ONLY

- The app is LOCKED to landscape (sensorLandscape: both landscape directions). There is NO portrait layout anywhere: not in menus, not in the game, not in loading.
- Support aspect ratios 16:9, 18:9, 19.5:9, 20:9, 21:9 and tablets 16:10 / 4:3. Respect display cutouts (notches) and gesture-bar safe areas: nothing important is ever under a cutout or too close to the edges (use a 24 dp margin plus safe-area insets).
- Immersive fullscreen (hide system bars, re-hide after they appear).
- All UI anchors to screen edges or corners and scales by screen height (not width), so nothing overlaps on any ratio. Test every screen at 16:9, 20:9 and 4:3.
- Touch targets at least 48 dp; the HUD scale is adjustable in Settings (70% to 150%).

## 4. GAME FLOW AND MENUS

1. LOADING SCREEN (first thing): progress bar, rotating tips (section 16), the line "Tip: this is an original game.", asset preload, audio decode, storage test, self-check. When loading ends go DIRECTLY to the main menu (no "tap to start"). Only the very first launch asks for the NICKNAME (max 12 characters, auto-suggest "noob123"); then a 3-screen tutorial (skippable). Never ask again; nickname editable in Settings.
2. FIRST SCREEN AFTER LOADING (the very first thing the player chooses): **NORMAL** or **PRO**. This is the ruleset (section 6 vs 7). The choice is remembered and can be switched at any time from the top of the main menu.
3. MAIN MENU (landscape): left column big buttons: PLAY, CHARACTER, WEAPONS, SETTINGS, STATS. Center: the player's 3D character with the equipped weapon rotating slowly, with a soft background. Top right: rank badge, nickname, small currency-free profile.
4. PLAY: choose game type (SNIPER SHOOTER or ARENA STRIKE), then SINGLE PLAYER or MULTIPLAYER.
   - Single Player: offline vs bots, difficulty Easy / Normal / Hard / Expert, bot count, map choice. Rank is LOCKED (show a lock).
   - Multiplayer: Ranked / Unranked / Short Game (Arena) and optional ONE SHOT toggle; Solo queue or Private Room (code).
5. After a match found: lobby screen with character preview, then a 3-second countdown into the match.
6. End of match: results, rank change, Play Again, Menu.

## 5. CONTROLS AND HUD (landscape layout, default positions, all movable in a layout editor)

Percent values are from the left/top of the screen. The layout editor lets the player drag and resize every button, with a Reset button and a left-handed preset.

- MOVE JOYSTICK: bottom-left (12% x, 72% y). Floating joystick option.
- LOOK: drag anywhere on the right half that is not a button. Sensitivity sliders (hip, scope 1, scope 2, ADS), per-weapon multiplier, optional gyroscope aim with its own sensitivity, invert Y option. All AUTO-SAVE.
- FIRE: biggest button, right side (90% x, 68% y). A second FIRE button on the left (above the joystick, 22% x, 48% y) for left-thumb firing; both can be enabled. Fire-while-dragging must work (drag to aim with the same thumb that holds FIRE, multi-touch must be solid).
- JUMP: right cluster, to the LEFT of FIRE and slightly lower (80% x, 82% y). NEVER next to the joystick.
- SCOPE / ALT: right, above FIRE (88% x, 44% y).
- RELOAD: small, (72% x, 66% y).
- CROUCH (toggle): (96% x, 90% y) small. WALK (hold, Pro only, slow silent walk): left above the joystick (7% x, 52% y).
- WEAPON SLOTS: small row top-right below the Stats button: primary, sidearm, knife.
- STATS button: SMALL (36 dp) top-right corner. Opens a panel with my kills, deaths, K/D, headshot %, damage, best streak and the full scoreboard. Closed by default. If the player never taps it, none of this is shown on screen.
- QUIT button: small (28 dp) top-left corner, with a "Leave match?" confirm.
- Persistent HUD only: HP and armor (bottom-left above the joystick, small), ammo (bottom-right near FIRE), money (Arena, small), team round score tiny at the top center with the round timer, crosshair, a small minimap-free design (NO minimap, NO radar).
- KILL FEED: ONLY events about me ("You > noob3 [HEADSHOT]", "noob3 > You"). NEVER show other players' kills (no "bot2 killed bot3"), in any mode.
- No permanent kills/deaths counters on screen (they live inside the Stats panel).
- Hit marker, damage numbers (optional), headshot ding, directional damage indicator, short kill banner with tags (section 8).
- NO AUTO-RELOAD anywhere: a weapon reloads ONLY when the player presses RELOAD. On an empty magazine show "Reload!" and the trigger only clicks. (The delay between sniper shots is a cooldown, not a reload.)
- Haptics: short pulse on shot, hit, kill (toggle).

## 6. NORMAL MODE (easy, forgiving)

- Move, jump and shoot freely: moving or jumping does NOT affect accuracy. Spread is zero when aiming and only small recoil.
- Jump height 1.1 m, short cooldown 0.4 s, full air control.
- Soft aim assist (slows the crosshair about 30% over a target), slightly larger hitboxes (head 1.2x).
- Damage numbers: full values from the weapon table in section 9. Players have 100 HP (Arena) or 150 HP (Sniper Shooter).
- No-scope shooting works everywhere.
- Enemy names above heads in unranked.

## 7. PRO MODE (more tactical and realistic, headshot-oriented)

Same game, same maps and weapons, but the rules are tighter. Use these exact rules:
- HEADSHOTS MATTER: head damage multiplier is 1.0x of the table's head value while body damage is reduced to 75% of the table and leg damage to 70%. Rifles, snipers and heavy pistols kill in one headshot; body shots need 3 to 4 hits. Smaller head hitbox (0.85x of normal) and a small visible dot on each head as the aim target (the character model looks the same).
- ACCURACY RULES (the bullet really goes off target, it is not just visual):
  - Standing still or crouched still: perfect first shot (0 spread).
  - Slow WALK (hold walk): tiny spread (0.4 degrees), silent footsteps.
  - RUNNING: large spread (4 degrees for rifles, 6 for SMGs, 8 for snipers: effectively a miss at range).
  - IN THE AIR (jumping or falling): huge spread (7 degrees rifles, 12 degrees snipers).
  - Accuracy recovers 0.15 seconds after stopping (a quick "counter-strafe" tap restores it) and 0.25 seconds after landing.
  - Sustained fire adds recoil and spread as the spray continues (weapon-specific recoil pattern that can be learned).
- JUMP IS WEAKER: jump height 0.55 m (about half of Normal), a cooldown of 0.9 seconds, reduced air control (30%), and a 0.3-second slowdown (70% speed) after landing. No bunny hopping.
- Movement speed: running 100%, walking 55%, crouching 40%, carrying a heavy weapon slower.
- Footsteps are loud when running or jumping and silent when walking or crouching.
- No aim assist.
- In SNIPER SHOOTER + Pro: only headshots kill; body shots can reduce HP down to a minimum of 30 and never kill; the one who finishes with a headshot gets the kill. The same running/jumping accuracy penalties apply (a moving sniper shot goes off target).
- Ranked queues always use the Pro ruleset (Normal ruleset is for unranked and single player; the player can still choose Pro in unranked and single player).
- Show the active ruleset ("PRO") clearly in the lobby and at the match start.

## 8. SNIPER SHOOTER (free-for-all, 10 players, 3-minute matches)

- One sniper rifle (original design), 4 seconds between shots (a ring on the FIRE button). Instant hit (hitscan). In Normal: no spread penalty, no-scope shots are accurate, moving does not matter. In Pro: section 7.
- 150 HP. Body 80, head 200 (instant kill). Wall penetration allowed with damage halved (head 100, body 40); a different hit marker for wall hits.
- Regen +10 HP every 2 seconds (pauses 1 second after taking damage).
- KILL BONUS: every kill gives +50 bonus HP for 10 seconds (blue bar on top of the HP bar with a ring countdown); another kill before it ends resets the timer to 10 s plus 1 s per kill in the streak (max 15 s) and refills the bonus to +50 (never stacks above 50). Streak and bonus reset on death. Damage hits the bonus first.
- Respawn after 3 seconds at a safe spawn (never in front of an enemy).
- KILL MARKER (original design) with tags shown under it, 1 to 3 at a time: HEADSHOT, NO SCOPE, WALLBANG, LONG SHOT (over 40 m), JUMP SHOT, MOVING SHOT, FINISHER (Pro), REVENGE, DOUBLE, TRIPLE, QUAD, PENTA. Each tag has a different sound. The marker is customizable in Settings: 10 shapes (star burst, skull, crosshair, diamond, crown, bolt, flame, snowflake, heart, ring), color, size, animation, sound, and a "Test marker" button.
- ONE SHOT option: any hit kills, including body shots and shots through walls. No regen, no bonus HP.
- Offline bots: named noob1, noob2...; they move constantly, take cover, jump, shoot with a reaction delay by difficulty. CAMPING RULE (offline only): standing still more than 8 seconds shows "Keep moving!", after 12 seconds the player takes damage until dead.

## 9. ARENA STRIKE (5 vs 5, elimination only)

- Teams: Sun team and Moon team; sides swap at halftime. One round: 20-second BUY phase (players stay in their spawn), then 90 seconds of fighting. A round ends when one team is eliminated, or at time end the team with more total HP alive wins. Dead players spectate teammates until the next round. Up to 15 rounds, first to 8 wins; a tie after the last round plays one sudden-death overtime round. Short Game: up to 7 rounds, first to 4.
- 100 HP. Armor: Light Vest ($400, +25) and Heavy Vest ($900, +50); armor absorbs 60% of damage until depleted. No friendly fire. Bullets penetrate thin walls with 50% damage.
- ECONOMY: start $900; round win +$2,400; round loss +$1,600 plus a loss-streak bonus +$300 per consecutive loss (max +$900); kill +$150 (+$100 for sniper kills, +$200 for shotgun kills); cap $9,000. Weapons are kept if the player survives. Buy menu (landscape grid): money, weapons by category with price, damage and small stat bars, a clear "can't afford" state, a "Buy last loadout" button, and optional drop-weapon-to-teammate.
- WEAPON TABLE (original; H/B/L = head/body/leg damage; ONE data file so numbers are easy to change):
  - SIDEARMS: Pop (free, semi, 12 mag, H90/B26/L21, reload 1.6 s) | Blink ($400, fast semi, 15 mag, H80/B22/L18) | Hornet ($500, 3-round burst, 18 mag, H70/B20/L16 per bullet) | Thunder ($800, heavy semi, 7 mag, H190/B70/L55, slow fire)
  - SMGs: Zip ($900, auto, 30 mag, H70/B22/L18) | Buzz ($1500, auto, 35 mag, H75/B24/L19)
  - SHOTGUNS: Boom ($850, pump, 6 shells, strong close range, B105 close, falls off fast) | Pump ($1750, auto shotgun, 8 shells, B90 close)
  - RIFLES: Oak ($1800, burst rifle, 30 mag, H120/B30/L24) | Kestrel ($2100, auto, 25 mag, H145/B38/L30) | Falcon ($2800, auto, 30 mag, H140/B35/L28, best at range)
  - SNIPERS: Longeye ($1000, bolt, 5 mag, H190/B95/L75, 1.3 s between shots, scope) | Skyline ($4300, heavy bolt, 5 mag, H250/B140/L100, 1.8 s between shots, scope, slow movement)
  - MACHINE GUNS: Rumble ($2800, 60 mag, H120/B32/L26, slow movement) | Tank ($3700, 100 mag, H125/B36/L28, slowest)
  - MELEE: Trusty Blade (free, always equipped).
  - Per weapon also define: fire rate, reload time, movement-speed penalty, recoil pattern, spread values per state (still, walk, run, air), range falloff, penetration, scope zoom levels.
- BOTS (offline and as optional fillers): buy by money, fight in squads of 5, use cover, strafe, peek, reaction delay by difficulty, never see through walls, never shoot through walls before knowing the player is there.
- ONE SHOT toggle also works here (any hit kills).

## 10. FIRST-PERSON HANDS AND WEAPON LOOK (stylized, original, low-poly, DEFAULT COLOR = BLACK)

FIRST-PERSON HANDS (required): the player always sees their own arms and hands in first person, holding the weapon. Low-poly gloved hands with sleeves (about 1,500 triangles). The sleeve color and the skin tone follow the player's character look. Animations: idle breathing, walk sway, run, jump, land, fire recoil, reload (the off-hand removes and inserts the magazine; the bolt is worked by hand on bolt-action weapons and pump shotguns), weapon draw, weapon swap, inspect, knife slash, scoping in and out. Weapon swaps must be quick (0.3 s).

WEAPON ART DIRECTION: every weapon has its own clear, unique silhouette that is recognizable at a glance, a clean stylized shape with defined edges, matte black as the default, small accent details (a thin lighter stripe, sight glow, a charm slot). Budget: each weapon model at most 3,000 triangles, one 256 px texture or flat colors, no normal maps. The skins in section 13 change the colors and patterns on top of this.

Weapon details:

Every weapon is matte black with dark-gray metal parts, thin lighter edges, a soft shine, subtle wear, and gloved hands. Details:
- Pistols (Pop, Blink, Hornet, Thunder): slide, front and rear sights, grip texture, trigger, magazine in the grip; Thunder is larger with a long barrel; Hornet has a short barrel.
- SMGs (Zip, Buzz): compact body, short barrel, stick magazine, folded-style stock.
- Shotguns (Boom, Pump): thick barrel; pump handle under the barrel for Boom; a drum-like shell box for Pump; black stock.
- Rifles (Oak, Kestrel, Falcon): long barrel, handguard, curved magazine, stock, small top sight.
- Snipers (Longeye, Skyline): very long barrel, big scope with a lens glint, bolt handle, a folded bipod; Skyline is heavier with a muzzle brake.
- Machine guns (Rumble, Tank): bulky body, box magazine or belt, carry handle, bipod.
- Knife: simple combat knife.
Feel: weapon sway while walking, recoil kick, slide or bolt movement on each shot, muzzle flash, shell ejection, magazine drop and insert on reload, short inspect animation, camera flinch on taking damage, tracer lines (color adjustable), bullet-hole decals (pooled, max 40), footstep, jump and landing sounds, positional 3D audio, distance muffling through walls.
Skins and accessories are applied on top of the black default (section 13). Keep realism stylized and blood-free (hit effects are small sparks or puffs only).

## 11. MAPS (all original, low-poly, light for weak phones)

Provide at least 6: YARD (balanced, three lanes), MAZE (grid maze with 3 m walls, corridors and a few open rooms, generated from a shared random SEED so every player sees the same maze), OPEN FIELD (a big EMPTY flat map with almost no cover and a few small ramps, so everyone sees everyone), WAREHOUSE (crates and catwalks), ROOFTOPS (platforms, gaps and ramps), CANYON (long lanes and rock walls). Every map has symmetric team bases, safe spawn points (never in front of an enemy), thin walls for penetration, and a clear day/night version. In single player the player picks the map; in multiplayer the lobby (or server) picks a random map and a seed and sends them to everyone. Budget per map: under 15,000 visible triangles, one texture atlas of 512 px (or flat colors), baked or flat shading, no real-time shadows (use blob shadows), at most 60 draw calls in the whole frame, no post-processing. Default target 30 FPS (60 FPS optional), render scale automatic between 0.5x and 0.9x to hold the frame rate, and a Low-power mode that lowers effects when the phone gets hot.

## 12. MOVEMENT AND COLLISION (the most common bug: fix it first)

- Player collider = capsule (radius 0.35 m, height 1.8 m, crouch 1.2 m). Move per axis and SLIDE along walls: moving diagonally into a wall keeps moving along it. The player is stopped ONLY when something solid is directly in front.
- Auto-step up to 0.35 m (small edges, seams, stair edges). No invisible walls, no sticking on corners, no catching on the seams between wall blocks (merge adjacent colliders). Stairs and ramps work smoothly.
- Never let the player fall through the floor or get pushed outside the map; clamp to map bounds; if a position is NaN or outside bounds, respawn safely.
- Test: run along every wall, into every corner, over crate edges, through doorways and the whole maze.

## 13. CHARACTER, SKINS, ACCESSORIES (all FREE, auto-saved, no save button)

- CHARACTER CREATOR: boy or girl, skin tone, face (4), hair style (8) and hair color (palette + picker), outfit (casual hoodie, jacket, tracksuit, army uniform, tactical vest, suit), outfit color, headwear (none, cap, army cap, beanie, helmet), glasses, mask, shoes, backpack, and a "Random look" button. Live rotating 3D preview. A team armband shows allies vs enemies in matches. Optional aura (fire, ice, lightning, rainbow, stars) with very light particles.
- WEAPON SKINS: at least 8 per weapon, built with one system {base color, accent color, pattern, finish, effect} so every weapon can wear every skin. Presets: Candy Pop, Neon Grid, Ice Crystal, Lava Flow (animated glowing cracks), Sakura Petals, Galaxy, Golden Royale, Forest Camo, Ocean Wave, Pixel Block, Glitch, Steampunk Brass. Rarity glow tiers are visual only; all free. Custom color picker, gradient, pattern, metallic/matte/glossy finish. Each weapon remembers its own skin and accessories.
- WEAPON ACCESSORIES (cosmetic only): sight style, barrel style (short, long, suppressor look, compensator), magazine style, grip, charms/keychains (star, heart, duck, cube, planet), stickers, tracer color, muzzle flash color, kill counter, inspect animation.
- WEAPONS SCREEN: weapon list with a rotating 3D preview, tabs Skin / Accessory / Settings. Per-weapon settings: sensitivity multiplier, scope sensitivity, crosshair override, view-model position (left, center, right).
- Other players see my character look and my weapon skin.

## 14. RANKS AND VISIBILITY RULES

- RANKS (original names; multiplayer only; locked in Single Player; Unranked and Short Game don't change rank): Stone, Copper, Silver, Gold, Crystal, Sapphire, Mythic, Legend, Apex. Each tier except Apex has 3 divisions. Win +20 to +30 rating, loss -15 to -25, with a small kill-based bonus. 3 placement matches. Original rank badges, a progress bar, a rank-up animation. Saved separately for Arena and Sniper.
- In RANKED matches: enemies have NO name tags, NO markers, NO outlines, NO radar. Only teammates show names. In UNRANKED: enemy nicknames show above their heads only when the enemy is visible (never through walls).

## 15. SETTINGS

Sensitivity (several sliders), crosshair editor (style, color, size, gap, dot, outline), layout editor, HUD scale, left-handed, gyroscope, display: Day/Night theme (menu and sky), menu background chooser (sunny field, city dusk, space, beach, snow, neon), graphics: NO quality menu; only "Performance mode" (auto), "Reduced effects", target FPS (30 / 45 / 60) and "Show FPS and ping"; audio: master, music, effects, voice, footsteps volume; haptics; language (English and Arabic with full right-to-left support, all text from one translations file); "Fill with bots" (default OFF); nickname; kill marker customization; privacy policy link; delete my data. EVERYTHING AUTO-SAVES. Local save plus optional cloud backup (Google Play Games sign-in or an anonymous account id).

## 16. TIPS AND TUTORIAL

Rotating tips on the loading screen and between rounds (translate to Arabic): "Reload only when you are behind cover.", "Headshots deal the most damage.", "In Pro mode, stop for a moment before you shoot.", "Jumping and running make you miss in Pro mode.", "Keep moving, standing still makes you easy to hit.", "Buy armor in the first rounds.", "Some shots can go through thin walls.", "Check Stats any time with the small button.", "Try the Maze map for close fights.", "Invite a friend with a private room code.", "A streak gives bonus HP for a few seconds.", "Walk (hold) to stay silent and accurate." A 3-screen interactive tutorial on first launch (move, shoot, scope, reload, jump), skippable, replayable from Settings. Short first-time tip bubbles for new buttons.

## 17. ONLINE MULTIPLAYER

Goal: real players, low latency, no lobby bugs. Ask me which backend I can use BEFORE writing network code and make the network layer swappable behind one interface (Net.connect, join, leave, send, onMessage).

PRIMARY (no server, because hosting is GitHub Pages only): peer-to-peer WebRTC using PeerJS (load https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js, or bundle it locally). The first player in a queue becomes the lobby host and matchmaker (lobby peer ids "as5-" + queue key + "-" + slot 1..30: try to create the Peer; if the id is taken, connect to that host; if it is full or does not answer in 6 seconds, try the next slot). After the start, every player links directly to every other player (full mesh, max 10 players). The victim applies damage with its own rules and ignores impossible hits (damage too high, shooter dead, faster than the weapon's fire rate, friendly fire, too far); the victim broadcasts the kill and everybody updates scores from it. The "game host" (who runs the round logic) is always the connected player with the LOWEST id. If PeerJS or the broker is unreachable within 10 seconds show "Online unavailable" with Retry and "Practice with bots". Be honest in the UI: some mobile networks block direct connections, so a link to one player may fail; the match continues without that player.
OPTIONAL LATER: an authoritative dedicated server (Node.js, 20 Hz tick, client-side prediction, lag-compensated hits). Keep the network layer behind one interface (Net.connect, join, leave, send, onMessage) so this swap is easy.

MATCHMAKING RULES (both options):
- Queue key = game type + ranked + short + pro + oneshot. Different keys never mix.
- Single Player needs only one human. In Multiplayer, if I am the only player found, I do NOT start alone: show "No players in the queue yet. Wait for someone, or invite a friend." with a live counter (1/10), a Cancel button, an optional "Practice with bots instead" button, and an "Invite a friend" button that creates a PRIVATE ROOM with a 6-character code and a Share button (system share sheet). A friend enters the code in "Join with code".
- The match starts when at least 2 players are in and a 15-second wait is over; 10 players start instantly. Teams are balanced (a lobby of 2 is 1v1).
- LATE JOIN: new players entering the same queue may join a running match (Arena: until round 4; Sniper: during the first 90 seconds) up to 10 players, assigned to the team with fewer players (two new players: one on each team).
- Bots fill empty slots ONLY if "Fill with bots" is ON. NEVER show bots as real players; practice matches are labeled "Practice (bots)".
- If the server or network is unreachable, show a clear message with Retry and "Practice with bots".
- RECONNECT: if my connection drops (network switch, app in background), keep my match, show "Reconnecting..." for up to 20 seconds, keep a session token, rejoin the same match and receive a full state sync (round, phase, scores, alive flags, money, positions). I am invulnerable and cannot shoot while reconnecting. If it fails, return to the menu with a message. After 30 seconds absent the server replaces me with a bot only if bots are enabled, otherwise the slot closes.
- HOST MIGRATION (P2P): if the host's link drops (close, error, or no heartbeat for 5 seconds), every client recomputes the lowest connected id; the new host continues from the last round state and broadcasts a full sync. A dropped normal player triggers "player left" and the match continues. A failed link to one player never ends the match.
- Heartbeat every 3 seconds, ping shown in the corner, region/ping selection, AFK kick (45 seconds idle), report button (basic), private rooms, a party invite by code.
- Everything fails safely: catch all network errors, never freeze the game.

PERFORMANCE ON MOBILE DATA (no lag spikes):
- Send small binary or compact messages, position at 10 to 15 Hz, quantize values, send only changes, no per-frame allocations (object pools), no JSON parsing on every frame in hot paths.
- Dynamic render scale (0.6x to 1.0x) to hold the target FPS; thermal-aware (drop effects when the phone is hot); cap particles at 80; max 10 characters rendered; LOD for far players; pre-decoded audio buffers; draw calls under 100; no garbage-collection spikes; loading never blocks the main thread.
- Show a ping indicator; if ping is above 150 ms warn the player; keep gameplay responsive with prediction.

## 18. DEVELOPMENT PHASES (do one at a time, test, then continue)

- PHASE 0: choose the stack, project structure, data files (weapons, maps, ranks, translations), the landscape-only setup, the save system, the loading screen and first-time flow, main menu skeleton with Normal / Pro choice.
- PHASE 1 (offline core): movement and collision (section 12), looking, shooting, reloading by button only, the HUD and button layout (section 5), the Yard map, one weapon, hit markers. DONE only when: no sticking anywhere, no auto-reload, the Jump button is right of center, the Stats panel works, the kill feed shows only my events.
- PHASE 2: all weapons, recoil and spread rules for Normal and Pro (sections 6, 7, 10), buy menu and economy, armor, the full Arena Strike round flow with bots, Sniper Shooter with bonus HP and tags, One Shot option, camping rule.
- PHASE 3: character creator, weapon skins and accessories, weapon screen, settings, kill marker customization, tips, tutorial, Arabic and English.
- PHASE 4: all maps (Maze with seed, Open Field, Warehouse, Rooftops, Canyon), map selection, bot navigation on every map.
- PHASE 5: networking (section 17): lobby, matchmaking rules, late join, private rooms, reconnect, host migration or server reconciliation, ranked rules (hidden enemies), ranks and rating.
- PHASE 6: polish and optimization (section 19), Android release build.

## 19. KNOWN MISTAKES TO AVOID (these already happened before, check every item at the end of every phase)

1. Doing only part of the instructions when many are given at once. Work phase by phase, then re-read this document and verify each requirement.
2. Weapons reloading by themselves. Reload only by button.
3. The player stopping or sticking on invisible edges, corners or seams.
4. The Jump button placed next to the movement joystick, or buttons overlapping on some screens.
5. Showing kills/deaths permanently, or kill-feed lines about other players.
6. A Stats button that doesn't exist or doesn't open.
7. Showing enemy positions, markers or names in ranked.
8. Starting a multiplayer match alone, or presenting bots as real players, or letting a single player wait forever without options.
9. Default weapon color not black, or models that look cartoonish instead of realistic.
10. Wrong orientation or leftover portrait screens (this game is landscape only).
11. Touch and mouse events both firing (a double shot); use pointer events with multi-touch tracking.
12. Audio not unlocking on mobile; always resume the audio context on the first touch; layer and randomize sounds so they are never identical twice in a row; generate fallback sounds if a file is missing.
13. Settings and progress not auto-saved.
14. Layout broken on some aspect ratios or under notches.
15. Frame rate drops, memory leaks, garbage-collection hitches, physics NaN values.
16. Host or connection loss freezing the match; missing reconnect.
17. Copying anything from existing games (names, maps, abilities, models).
18. Hit detection trusting the client blindly in an online ranked game.

## 20. DISTRIBUTION (free PWA, not Google Play)

The game is published as a free web app on GitHub Pages and installed from the browser. I will provide a ready "PWA kit" with these files in the website root: manifest.webmanifest, sw.js (service worker), pwa.js, version.json, icon-192.png, icon-512.png, icon-maskable-512.png and a placeholder index.html. You must:
- Add to index.html: <link rel="manifest" href="manifest.webmanifest"> and <script src="pwa.js"></script>, plus <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"> and <meta name="theme-color" content="#0b1020">.
- List EVERY file the game needs (code, Three.js, models, textures, sounds, fonts) in the ASSETS array of sw.js, so the whole game works OFFLINE after the first visit. Use relative paths only (the site lives in a sub-folder like /REPO/).
- Keep the release number in 3 places: VERSION in sw.js, APP_VERSION in pwa.js, "version" in version.json, and tell me to change all three on every update. Old versions can be disabled by raising "minVersion" in version.json (players who are online then see an "Update required" screen).
- Show an "Install" button in the menu (window.installApp() and the "installable" event) and, on iPhone, a hint: Share > Add to Home Screen.
- The whole game must work with no internet except the online modes. No external fonts or CDN files at runtime (bundle everything), or they will fail offline.
- Do not use real brand names (no "Valorant" or any other game) anywhere in names, descriptions or tags.
- Provide an "assets and licenses" file listing every third-party library (Three.js, PeerJS) and its license.

## 21. FINAL ACCEPTANCE TEST (the game is done only if all pass)

Landscape only on 16:9, 20:9 and 4:3 and with a notch; Normal and Pro rules behave as written (including the accuracy penalties and the weaker jump); every weapon fires, reloads by button and deals the table damage; economy numbers (start 900, win 2400, loss 1600 plus streak, kill rewards, cap 9000); armor; wall damage; round flow, halftime, overtime and short game; Sniper bonus HP, regen, streak timers and tags; One Shot; ranked hides enemies and unranked shows names; all maps without sticking; single player difficulties; multiplayer waiting rules, 2 players joining each other, 2 late players on opposite teams, private room code, host leaving, my own reconnect; skins and accessories visible to others; auto-save after closing and reopening; Arabic right-to-left; frame rate steady on a 2 GB phone and the phone does not overheat in a 15-minute match; first-person hands visible and animated; the game installs from the browser, works offline, shows the update screen when version.json raises minVersion.

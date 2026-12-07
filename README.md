# RAINLINE — What the Rain Washes, the River Carries

[![make.fun Competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/regian/rainline-v0/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/regian/rainline-v0/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Atmospheric monsoon cedar tea-mill mystery rendered in procedural storybook watercolor and gouache on an HTML5 `<canvas>` with zero build step and zero external network dependencies.

## World & Mechanics
- **0.5-Second Diagonal Rainline Split**: Overhanging cedar eaves carve a luminous boundary between warm charcoal-lit interior shadow (where white chalk tallies stay legible) and silver-slate monsoon rain (where falling runoff washes false chalk away to expose emerald-carved guild contracts underneath).
- **Full Valley Scope**: 18 playable scenes, 162 interactive hotspots, 60 story-solved puzzle steps grounded in eaves proverbs and physical contrast, 10 named villagers tracking 68 persistent `SAW` and `HEARD` deeds, 1,420+ re-readable notice and dialogue lines, procedural Web Audio monsoon foley, localStorage ledger persistence, and 4 endings.
- **Irreversible Triple-Coupled Cascade (`X -> Y -> Z`)**: Diverting the bamboo rain-chute with the brass sluice pin washes Broker Kazu's ledger wall and drives him indoors into Rin's tea vault, permanently shifting villager witness testimony and wharf access.

## Desktop Controls
- **Left-Click Ground**: Walk Sora immediately with puddle-ripple feedback and mid-walk re-targeting.
- **Left-Click Hotspot / Reply**: Walk-then-interact or deliver memory-tagged conversation replies.
- **Right-Click**: Inspect any scene hotspot or satchel item without moving.
- **Satchel (`1–4`, `Tab`, or Click)**: Equip tools onto the custom painted brass-hook verb cursor.
- **Shortcuts**: `J` Story Journal, `H` Contextual Hints, `M` Audio Mute, `Space` Cycle/Advance Scene, `R` Reset Scene.

## Running & Packaging
- **Serve Locally**: `node serve.ts` and open `http://localhost:8080`
- **Capture Views (`shots.json`)**: `?shot=hero&seed=1`, `?shot=mechanism&seed=1`, `?shot=memory&seed=1`, `?shot=reckoning&seed=1`
- **Build Dossier**: `MAKEFUN_OUTPUT_DIR=out node main.ts`

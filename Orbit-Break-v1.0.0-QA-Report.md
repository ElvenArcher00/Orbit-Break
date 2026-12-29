# Orbit Break 1.0.0 · Final QA report

**Disposition** — No release-blocking defect found in the checks below. Feature freeze held. The RC3.2 HTML and source were backed up before editing. Tests used isolated browser profiles and generated saves. No personal progress was changed.

| Artifact | SHA-256 |
|---|---|
| Approved RC3.2 | `0f3d607870e35809886a1c9c48b1b27fb3d55df155686831e011692e52e226d5` |
| Stable 1.0.0 · 479,478 bytes | `48edd90ac2d729d42ddba3d0a7d7138f4c8cd837331e35b633b2ab1774bf9cca` |

The source comparison found changes only to the document title, version constant, About label and one comment. Settings and About use the same version constant. No temporary player-facing review, test or unlock controls were found. The legacy save fields and internal anti-stall warning remain intentional.

## Test environment

Debian 13, Node 24.22.3 and Playwright with headless Chromium 156.0.8078.79, GPU disabled. Browser tests used offline mode, isolated storage and touch emulation. Most loaded the exact HTML through local request interception. A second test supplied the entire document to a blank browser page with no request handler, server or persistent storage. Deterministic simulations advanced the production fixed-step solver faster than wall time.

## Results

| Area | Final verification |
|---|---|
| Standalone operation | The blank-page run initialized, launched a touch shot, paused, validated and exported a JSON save with zero network requests or page errors. The storage-enabled run displayed Version 1.0.0 in About and restored a live Classic volley at the same tick after reload. No additional resource was requested. |
| RC3.2 compatibility | A generated RC3.2 profile preserved Classic, Voyage, Blitz, Daily and Zen sessions, charts, records, collection, loadout, favorites and settings. Compared same-storage loading and an exported JSON imported into a fresh 1.0.0 profile. The import preview showed five sessions. An unsupported version was rejected. |
| In-flight save | A 250-ball Zen volley at 75% resumed after 11 physical crossings with eight children and 25 units of fractional credit. It finished with 187 total copies and a valid next board. Zen Undo, Repeat Setup, preset changes, Save &amp; Home and confirmed End Session with reload passed. |
| Mobile aiming | 60 touch launches per viewport at 360 × 800, 390 × 844, 412 × 915 and 430 × 932. All 240 launched. No missing first-frame guide, stale guide or direction mismatch was recorded. |
| Physical Splitter | Passed all 80 roster, strength and speed combinations. Tested 25, 50, 100, 250 and 500 balls, 25–100% in quarter increments and ×1, ×2, ×3 and ×5. The controlled suite logged 9,588 births, all at valid swept contacts. No recursive or launcher births occurred. Forty contacts at 50% yielded 20 copies. |
| Prediction | Compared 42,198 first-child positions in the controlled suite. Maximum position error was below 8 × 10⁻¹⁴ board units. Initial angle and speed differences measured zero. Tested Off, Standard and Extended, including a one-hit target on a board with a laser. |
| Smart Return and Orbit Link | 280 paired Auto on/off outcomes agreed. All 32 safety guards passed. The empty 5° case reached 36 wall contacts. Across 18 Link activations and 30 READY inspections, the historical dashed path never appeared. |
| Progression | Replayed Classic, Blitz and three-star routes for 90 Voyage variations. All 270 stars and 60 distinct collectibles were earned in the isolated test profile and verified again after reload. Rarity counts were 20 Common, 18 Rare, 14 Epic and 8 Legendary. |
| Daily Orbit | All 30 recorded puzzle solutions passed. Practice preserved first-attempt records. The Manila date change matched in four emulated time zones. |
| Music | All 14 tracks were selectable on the earned profile. Short real-time samples from every track showed nonzero Web Audio output, with the requested song active and the same audio context and scheduler. Paused track switching passed in all five modes. Separate checks covered 24 rapid selections, locked tracks on a fresh profile, shuffle, repeat, favorites and saved overrides. |

## Dynamic Zen

Each specialized preset ran 100 consecutive volleys from one seeded start, using normal generation and settlement. A structural key compared field regions, portals, rings, beam geometry, deflectors, tools, special clusters and firing lanes. HP, cosmetic data, seeds and family labels were excluded.

| Preset | Distinct structures | Mean generation | Slowest generation |
|---|---:|---:|---:|
| Chain Reaction | 100/100 | 1.70 ms | 10.99 ms |
| Portal Practice | 100/100 | 0.92 ms | 5.56 ms |
| Gravity Playground | 100/100 | 0.74 ms | 2.30 ms |
| Orbit Link Training | 100/100 | 1.30 ms | 24.42 ms |
| Maximum Chaos | 100/100 | 4.42 ms | 36.03 ms |

No checked route failed, no fallback or timeout was recorded, and no consecutive full structural key repeated. Maximum Chaos used eight dominant patterns, all nine well regions and all twelve Link families. Times measure the generation call on this host, excluding rendering and ball travel.

## Scope and known limitations

- Managed Chromium blocked direct navigation to local file URLs with `ERR_BLOCKED_BY_ADMINISTRATOR`. Offline document execution and absence of network dependencies were checked separately. Opening from a particular phone’s file manager remains device-dependent.
- Local storage can be unavailable or separate for differently named HTML files. Exporting before upgrading is recommended. A memory-only session must be exported before closing.
- Touch tests used emulation. No physical Android or iOS device tests, long thermal tests or new subjective listening evaluation were performed. Audio sampling does not establish artifact-free playback on every device.
- A precisely horizontal Splitter copy can remain in a closed path until the existing sustained-stall safeguard retires it. A branch can also change after an earlier ball alters the board. Both behaviors were retained from the approved build.
- These checks cover selected inputs and seeds. They do not guarantee every possible layout or frame rate.

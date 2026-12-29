# Orbit Break 1.0.0

**Every Angle Matters.**

Orbit Break is a standalone, browser-based arcade physics game. Aim shots across a descending brick arena, trigger chain reactions, and use wall rebounds and special mechanics to keep the launcher line clear.

The complete game is contained in `index.html`. It has no account requirement, build step, runtime dependencies, or network connection requirement.

## Play

Open [`index.html`](./index.html) in a modern desktop or mobile browser.

For the best standalone experience:

1. Download or clone this repository.
2. Extract the files if they are in a ZIP archive.
3. Open `index.html` in a browser that supports local JavaScript and Web Audio.
4. Tap the opening to begin. Audio becomes available after an initial interaction.

You can also serve the repository locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Game modes

| Mode | Objective |
|---|---|
| Classic | Keep descending bricks above the launcher line. |
| Voyage | Clear 30 stages across Normal, Hard, and Expert, with 270 stars available across 90 stage variations. |
| Blitz | Start with 30 balls and full Overdrive, then maximize your combo across ten committed volleys. |
| Daily Orbit | Solve a daily puzzle in up to three volleys. Only first-attempt wins count toward streaks. |
| Zen | Practice without a loss condition using dynamic, evolving, or fixed layouts. |

## Controls

| Action | Touch / mouse / pen | Keyboard |
|---|---|---|
| Aim | Touch or click the board, then drag relative to the launcher | Arrow keys |
| Precision aim | Hold still for half a second, then make small movements | Hold Shift with the arrow keys |
| Fire | Release the drag outside the cancel target | Space |
| Cancel | Release inside **Release to cancel** below the board | Escape |
| Pause | Open the pause control | Escape |
| Navigate menus | Tap or click controls | Tab and Enter |

Other in-game controls include Aim Assist, speed selection, Recall, Overdrive, pause settings, and save management.

## Core mechanics

- **Orbit Link:** Send a ball through both cyan rings with a wall rebound between crossings.
- **Splitter:** Create violet copies at physical crossings.
- **Explosives and electricity:** Damage neighboring bricks or chain electric hits.
- **Lasers and linked bricks:** Trigger row, column, and connected-cell effects.
- **Deflectors and portals:** Change ball trajectories and redirect movement.
- **Armor, regeneration, switches, wells, and bosses:** Combine layered brick behaviors throughout progression.

The game includes 14 original procedural tracks, 60 earned cosmetics, five named loadouts, and five independent game modes.

## Progress and saves

Orbit Break saves locally in the current browser. Use the game tab for only one active session at a time.

In **Settings → Save management**, you can:

- Export progress to a portable JSON file
- Import a save with a preview
- Restore a local backup
- Reset all progress after confirmation

Export before clearing browser storage, changing browsers, or replacing the HTML file. Local storage may be unavailable in some browser or file-viewer configurations; in that case, export before closing the page.

Save data uses the v8 format and remains compatible with the RC3.2 build.

## Documentation

- [Player Guide](./Orbit-Break-v1.0.0-Player-Guide.md) - controls, modes, mechanics, music, comfort settings, and save recovery
- [Release Notes](./Orbit-Break-v1.0.0-Release-Notes.md) - stable release overview and known limitations
- [QA Report](./Orbit-Break-v1.0.0-QA-Report.md) - test environment, measured results, and verification scope

## Technical notes

- Single-file HTML, CSS, and JavaScript game
- Canvas rendering
- Local browser storage
- Procedural Web Audio soundtrack
- Touch, mouse, pen, and keyboard input
- No external assets or build dependencies

## License

No license file is currently included in this repository. Copyright terms should be confirmed before redistributing or reusing the project outside personal use.

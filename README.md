# Starlight Surveyor

**Starlight Surveyor** is an original offline 2D canvas space exploration game built with procedural vector/canvas art and synthesized WebAudio sound effects.

Pilot your survey vessel across a procedurally generated 9-system star sector, scan worlds and deep-space anomalies, land on rocky, icy, volcanic, and jungle planets (or orbit-survey ringed gas giants), manage fuel and hull integrity through orbital hazards, upgrade your ship at **Aegis Spire**, and complete the 15-planet star chart and 18-entry discovery log.

## How to Run

Requires Node.js 22+:

```bash
node serve.ts
```

Then open `http://localhost:8080` in desktop Chrome (or pass `--port <n>`).

## Controls

- **Fly**: `W A S D` or `Arrow Keys` to thrust, or **Click** space / any planet / Aegis Spire to set an autopilot course
- **Survey / Dock**: `E` (or click the HUD action button) when near a planet or Aegis Spire
- **Scanner Pulse**: `Space` to emit a long-range sector scan wave
- **Star Map**: `Tab` to toggle the tactical full-sector map (`Mouse Wheel` or `+`/`-` to zoom)
- **Station Hotkeys**: `1`–`6` when docked at Aegis Spire to refuel, repair, or install upgrades
- **Pause / Mute**: `P` to pause, `M` to mute audio, `Enter` to start or restart

## Resources & Upgrades

- **Ore, Ice, Crystals, Data**: Harvested from planet surveys and deep-space anomalies.
- **Refuel & Repair**: Spend Ice to refuel (with an emergency top-up if low) and Ore to patch hull damage at Aegis Spire.
- **Upgrades**: Cryo-Tank (+max fuel), Deep-Field Array (+scan radius), Ion Thrusters (+speed & efficiency), and Composite Bulkhead (+max hull).

## License

MIT License — Copyright (c) 2026 Rifal Arif Rahman

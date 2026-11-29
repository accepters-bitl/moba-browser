# Release Notes — arcade-racer v0.1.0 (Engineering Pack)

## Release Classification

- **Type:** Engineering Specification Pack (`-engineering.zip`)
- **Executable / Source Included:** No (configuration templates and architectural blueprints only)
- **Build / Test Verification:** Not applicable to an engineering specification pack; no builds or tests were executed or claimed as passing.

## Highlights

1. **Scoped Prototype Definition:** Locks v0.1.0 to a single high-polish 3D driving prototype (no AI opponents, career mode, missions, or multiplayer).
2. **Performance-First R3F + Rapier Architecture:** Separates React HUD state from the 60Hz render/physics loop using mutable refs and throttled telemetry subscriptions.
3. **Arcade Driving Feel Contract:** Defines concrete curves for acceleration, smooth braking, anti-instant-reverse protection, speed-sensitive steering, handbrake slip, and nitro boost.
4. **Cross-Device Input & Layout:** Specifies full-viewport responsive canvas (`100dvw x 100dvh`) with keyboard controls and multi-touch pointer hold controls for mobile browsers.

## Open Decisions Before `v0.1.0-source`

1. **License Selection:** Choose an official license (e.g., MIT, Apache-2.0, or Proprietary) and replace `LICENSE.UNSELECTED.md` with `LICENSE`.
2. **3D Car & Texture Asset Procurement:** Source or author original/CC0/licensed glTF car mesh and PBR asphalt/city textures per `docs/ASSET_AND_LICENSING_MATRIX.md`.

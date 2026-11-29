# The Miraculors

A browser-first 2D multiplayer hero-brawler set in the original, twilight-lit Lumen City. This is a **pre-alpha foundation**: the launch experience, local guest flow, lobby, data-driven selection, development arena, and multiplayer room exist; combat, production matchmaking, and progression do not.

## What works

- Responsive launch, login, registration, and explicit local guest flow
- Game-focused lobby with hero, map, mode, Discord, settings, and matchmaking controls
- Two original data-driven Miraculors and four maps
- Lazy-loaded Phaser arena with WASD movement, aiming, camera, and bounds
- Fastify + Colyseus server with validated input and a 30 Hz authoritative simulation
- Supabase-ready authentication and an RLS-enabled profile migration

```mermaid
flowchart LR
  UI[React UI] --> Auth[Supabase Auth]
  UI --> Game[Phaser client]
  Game -->|inputs / WebSocket| Room[Colyseus room]
  Room --> Sim[Authoritative simulation]
  API[Fastify API] --> Room
  Auth --> DB[(PostgreSQL)]
```

## Setup

Requires Node 22+ and pnpm 10+. Run `pnpm install`, copy `.env.example` to `.env`, then run `pnpm dev`. Web runs at `http://localhost:5173`; Fastify and Colyseus run at `http://localhost:2567`. Supabase is optional for guest mode.

Workspace boundaries: `apps/web` contains React UI and Phaser presentation; `apps/server` owns networking and simulation; `packages/shared` owns protocols; `packages/game-data` owns typed definitions.

Quality commands: `pnpm format`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.

See [development](docs/DEVELOPMENT.md), [architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md), [game design](docs/GAME_DESIGN.md), and [roadmap](docs/ROADMAP.md).

All shipped IP must be original. Do not add existing franchise assets. No software license has been selected; see `LICENSE.UNSELECTED.md`.

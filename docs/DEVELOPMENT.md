# Development

Install with `pnpm install`, copy `.env.example` to `.env`, then run `pnpm dev`. Keep per-frame state in Phaser/Colyseus, menu state in Zustand, and remote resources in TanStack Query. Add heroes/maps through `packages/game-data` and network payloads through `packages/shared`. Debug `/health`, then browser network/console panels. Supabase actions intentionally report missing configuration while local guest mode remains available. Validate with all root quality commands.

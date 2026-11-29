# Repository instructions

- Preserve the React/Phaser boundary; no frame state in React.
- The server owns movement, combat, cooldowns, results, and rewards.
- Validate every client message with a shared schema.
- Put reusable definitions in `packages/game-data`; do not branch by hero name.
- Keep all IP original and licensed. Never expose secret keys through Vite.
- Use strict TypeScript; avoid `any`, silent buttons, and fabricated statistics.
- Run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`.

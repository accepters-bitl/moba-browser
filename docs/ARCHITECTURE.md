# Architecture

React owns routing, authentication, menus, accessibility, and lobby state. Phaser is dynamically imported only by the game route and owns rendering, input, camera, and effects; it is destroyed on unmount. The browser sends validated intent to Colyseus. A fixed-timestep room clamps movement and owns positions. Future prediction/interpolation belongs in networking, never React state.

Fastify shares HTTP with WebSockets. Active matches remain in memory; PostgreSQL stores identities, profiles, and completed summaries only. Production targets Cloudflare Pages for web and a persistent container/VPS for game servers with WSS and restricted CORS.

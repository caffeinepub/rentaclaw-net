# Specification

## Summary
**Goal:** Add a v0 single-user, single-instance OpenClaw instance system with persistent sessions, memory, provider configuration, logs, and a simple React dashboard UI.

**Planned changes:**
- Add a v0 Controller API to the existing single Motoko backend actor to create/get a caller’s logical instance and maintain a principal→instance mapping.
- Implement an internal Instance subsystem in Motoko with upgrade-safe persistent models and storage for sessions, turns, memory items, instance/provider config, and rolling logs.
- Expose public backend APIs to initialize instance config, create/list/get sessions (with turns), send messages, read/manage memory, update/test provider connection (stub), and fetch paginated logs.
- Implement the v0 `send_message` flow with context building, a Local Heartbeat Engine, routing rules (local vs external placeholder), deterministic memory update rules, and structured logging/error handling.
- Add a new React “v0 system UI” area with an Instances List (single instance) and an Instance Detail screen with tabs: Chat, Providers & Gateways, Memory, and Logs.
- Add a small frontend client + React Query hooks for the new backend APIs using the existing authenticated actor pattern, with cache invalidation and loading/error states.
- Add a new header navigation item linking to the v0 system UI route without disrupting existing pages or styling.

**User-visible outcome:** Users can open the new v0 dashboard, view their (single) instance, chat in sessions with persisted conversation history, configure a provider (API key masked), view/manage memory items, and browse paginated logs; all data remains intact across canister upgrades.

# System Architecture

## Architecture
Use a TypeScript monorepo with shared domain packages and a modular backend. Start with clear modules, not premature microservices.

- Android: Expo + React Native
- Web/PWA: TanStack Start
- Admin and sponsor workspaces: web apps with role-based access
- Data/auth/realtime: Supabase PostgreSQL, Auth, Realtime and Row Level Security
- Edge/API: Cloudflare Workers
- Media: Cloudflare R2 for object storage; evaluate Cloudflare Stream or another managed video pipeline for transcoding and delivery
- CI/CD: GitHub Actions

## Trust boundaries
Clients are untrusted. All campaign eligibility, attribution qualification, reward calculation, wallet posting, moderation decisions and payout state transitions are server-authoritative. Never accept an amount, balance or approval status from a client as truth.

## Package responsibilities
- types: shared contracts and enums
- validation: Zod input schemas
- api-client: typed HTTP client
- auth: session and role helpers
- feed-engine: deterministic feed ranking functions
- reward-engine: pure reward rule calculations; persistence handled server-side
- attribution: signed/validated campaign attribution and deduplication
- ui/config: shared components and configuration

## Environments
Separate development, staging and production Supabase projects and Cloudflare resources. Use least-privilege credentials, environment-specific secrets, migration review and backups.

## Reliability
Use idempotency keys, retry-safe jobs, transactional budget reservation, immutable financial journal entries, webhook signature validation, dead-letter handling and reconciliation reports. Log correlation IDs without exposing tokens or sensitive personal data.

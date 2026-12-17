# ZedStream

**Watch. Create. Share. Earn.**

ZedStream is a Zambia-first social video network and creator-economy platform, designed to expand across Africa. It combines short-form video, creator tools, communities and a sponsored distribution marketplace.

## Product principles
- Reward verified, genuine, campaign-funded outcomes—not raw clicks, shares or recruitment.
- No pay-to-join, pyramid mechanics or guaranteed earnings.
- Keep reward decisions, wallet movements and campaign budgets auditable.
- Build for Android, web/PWA, low-end devices and unreliable connectivity.
- Protect users through privacy-conscious fraud controls and strong moderation.

## Repository layout
- `apps/mobile`: Expo Android application
- `apps/web`: TanStack Start web/PWA
- `apps/admin`: internal operations and moderation
- `apps/business`: sponsor and campaign workspace
- `packages/*`: shared UI, types, validation, auth and domain engines
- `backend/*`: Cloudflare Workers, jobs and services
- `supabase/*`: database migrations, Edge Functions, seeds and tests
- `docs/*`: product, architecture, security and delivery specifications

## Planned stack
TypeScript, Bun workspaces, Turborepo, Expo/React Native, TanStack Start, Supabase (Postgres/Auth/Realtime/RLS), Cloudflare Workers and R2. Video delivery provider selection remains an implementation decision; evaluate Cloudflare Stream against cost, quality and regional performance before production.

## Getting started
1. Install Bun (current stable) and Git.
2. Clone this repository.
3. Run `bun install` to generate the lockfile.
4. Copy `.env.example` to the appropriate local environment file and fill in local development values.
5. Follow [Deployment](docs/DEPLOYMENT.md) and [System Architecture](docs/SYSTEM_ARCHITECTURE.md).

The app workspaces are scaffolding targets at this stage; a directory existing does not mean its application has been implemented.

## Documentation
Start with [Product Blueprint](docs/PRODUCT_BLUEPRINT.md), [Business Model](docs/BUSINESS_MODEL.md), [Database Schema](docs/DATABASE_SCHEMA.md), [Reward Engine](docs/REWARD_ENGINE.md), and [Roadmap](docs/ROADMAP.md).

## Security
Never commit credentials, private keys, production data, service-role keys or payment secrets. Use GitHub Actions secrets and Cloudflare/Supabase secret stores. Report vulnerabilities privately to the repository owner.

## Status
Initial repository foundation. No live reward payments, production integrations or public launch are enabled by this scaffold.

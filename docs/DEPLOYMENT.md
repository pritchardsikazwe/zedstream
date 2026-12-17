# Deployment Guide

## Local setup
1. Install Git and Bun.
2. Clone the repository and run `bun install`.
3. Copy `.env.example` to a local ignored env file.
4. Configure a development Supabase project.
5. Run workspace scripts as they become available.

## Environments
Create separate development, staging and production resources. Never point local development at production data. Apply reviewed database migrations through a controlled pipeline.

## Cloudflare
Provision Workers and R2 buckets per environment. Store API tokens and provider credentials as encrypted secrets. Configure custom domains, routing, observability and limits only after staging validation.

## Android
Use EAS or a documented reproducible Android build pipeline. Keep signing credentials outside Git. Test release builds on supported low-end devices and real networks.

## Web/PWA
Build and test the TanStack Start app, verify service-worker update behavior, offline fallbacks, manifest/icons and accessible install flow before deployment.

## Release checklist
- CI, lint, typecheck and tests pass
- RLS and authorization tests pass
- Migrations reviewed and backup confirmed
- Secrets and environment URLs verified
- Media upload/playback tested
- Moderation and reporting operational
- Financial reconciliation tested in sandbox
- Rollback plan and monitoring active

No production deployment is configured by this initial scaffold.

# Database Schema (Proposed)

All primary keys use UUIDs unless a provider requires a separate external identifier. Store timestamps in UTC. Store money as integer minor units with an ISO currency code; never use floating-point money.

## Identity and social
- profiles, roles, user_roles, device_sessions
- follows, videos, video_assets, hashtags, video_hashtags
- likes, comments, saves, shares, share_events
- notifications, reports, moderation_actions

## Communities
- communities, community_members, community_posts

## Sponsors and campaigns
- businesses, business_members, campaigns, campaign_creatives
- campaign_targets, campaign_budgets, campaign_participants
- campaign_events, reward_rules, reward_events

## Finance
- wallets, ledger_accounts, ledger_transactions, ledger_entries
- payout_requests, payout_transactions

## Governance
- audit_logs, idempotency_records, webhook_events

## Key constraints
- Foreign keys and appropriate unique constraints for follows, likes, saves and provider references.
- Unique idempotency key scoped to the operation/account.
- Immutable posted ledger entries; corrections use compensating entries, never destructive edits.
- Campaign budget commitments and reward liability must be concurrency-safe.
- Index feed, owner, campaign, event-time and payout-status access patterns.
- Define retention and deletion/anonymisation rules for personal data and event logs.

## Security
Enable RLS on every exposed table. Default deny. Users may read/write only their permitted records; sponsor staff are scoped to their business; moderation and finance operations require privileged server-side roles. Never expose service-role credentials to clients.

This is a design baseline, not an applied migration. Review relationships, indexes, retention and policies before implementing SQL.

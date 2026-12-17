# API Specification (Initial Contract)

All write operations require authentication, schema validation, authorisation and rate limiting. Responses use stable error codes and correlation IDs. Exact paths may evolve during implementation.

## Identity and social
- POST /v1/auth/register
- GET /v1/feed
- GET /v1/videos/:videoId
- POST /v1/videos/upload-url
- POST /v1/videos/:videoId/publish
- POST /v1/videos/:videoId/like
- POST /v1/videos/:videoId/comments
- POST /v1/videos/:videoId/share

## Campaigns
- POST /v1/business/campaigns
- GET /v1/campaigns
- POST /v1/campaigns/:campaignId/participate
- POST /v1/events/attribution
- GET /v1/business/campaigns/:campaignId/analytics

## Wallet
- GET /v1/wallet
- GET /v1/wallet/transactions
- POST /v1/wallet/payout-requests

## Contract requirements
Use pagination cursors, request IDs, idempotency keys for retryable writes, UTC timestamps, integer minor-unit amounts and explicit currency. Never expose private risk signals or allow client-supplied reward amounts. Webhooks must be authenticated and replay-safe.

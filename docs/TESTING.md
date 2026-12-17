# Testing Strategy

## Required suites
- Unit: validation, feed ranking, attribution and reward calculations
- Integration: API, database constraints, RLS, jobs and webhook verification
- End-to-end: registration, upload, playback, follow, campaign participation and reporting
- Financial: ledger balance, idempotency, reversals, budget caps and reconciliation
- Security: authorization boundaries, upload validation, rate limiting and secret scanning
- Device/network: low-end Android, small screens, intermittent connectivity and low-data playback
- PWA: installability, offline/error states and service-worker updates

## Release gates
No release if critical security tests fail, ledger entries do not balance, reward caps can be exceeded, unauthorized access is possible, or moderation/reporting is unavailable. Test payment flows with provider sandboxes before any live transactions.

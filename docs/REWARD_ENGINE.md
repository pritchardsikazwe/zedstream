# Reward Engine

## Lifecycle
share created → share opened → view event → qualified view → optional engagement/conversion → risk review → approved reward → available balance → payout request → provider-confirmed payment.

## Qualification
A campaign defines objective, eligible audience, geography, dates, content, view qualification, per-user limits, caps, conversion rules and reward amount. Qualification must be objective-specific and robust against repeat loops, self-views, device farms and duplicate conversions.

## Controls
- Server-side event validation and signed attribution tokens
- Deduplication and idempotency at every event boundary
- Campaign and per-user budget caps enforced transactionally
- Risk scoring with human review and appeal paths
- Clear pending, approved, available, withdrawn and reversed states
- No reward for recruitment or merely inviting another person

## Financial integrity
Use a double-entry ledger. Each posting balances debits and credits. Keep campaign funding, platform fees, reward liabilities, payout clearing and reversals distinct. Reconcile internal records with payment-provider statements.

## Payout gating
Do not enable cash payouts until provider contracts, KYC/AML obligations, tax treatment, refund handling, support and reconciliation have been reviewed and tested. Provider confirmation—not a client callback—determines paid status.

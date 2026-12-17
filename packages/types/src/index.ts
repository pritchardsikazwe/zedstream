export type UUID = string
export type ISODateTime = string
export type CurrencyCode = 'ZMW' | 'USD'

export type AccountRole =
  | 'viewer'
  | 'creator'
  | 'business_owner'
  | 'business_member'
  | 'moderator'
  | 'finance_admin'
  | 'platform_admin'

export interface UserProfile {
  id: UUID
  username: string
  displayName: string
  avatarUrl: string | null
  bio: string | null
  roles: AccountRole[]
  createdAt: ISODateTime
}

export type VideoVisibility = 'public' | 'followers' | 'private'
export type VideoModerationStatus =
  | 'pending'
  | 'approved'
  | 'restricted'
  | 'rejected'

export interface Video {
  id: UUID
  creatorId: UUID
  caption: string
  playbackUrl: string | null
  thumbnailUrl: string | null
  durationMs: number
  visibility: VideoVisibility
  moderationStatus: VideoModerationStatus
  publishedAt: ISODateTime | null
}

export type CampaignStatus =
  | 'draft'
  | 'pending_review'
  | 'approved'
  | 'active'
  | 'paused'
  | 'completed'
  | 'rejected'

export interface CampaignBudget {
  campaignId: UUID
  currency: CurrencyCode
  totalMinor: number
  committedMinor: number
  spentMinor: number
}

export type RewardStatus =
  | 'pending'
  | 'approved'
  | 'available'
  | 'withdrawn'
  | 'reversed'

export interface RewardEvent {
  id: UUID
  campaignId: UUID
  participantId: UUID
  eventType: 'qualified_view' | 'engagement' | 'conversion'
  status: RewardStatus
  amountMinor: number
  currency: CurrencyCode
  occurredAt: ISODateTime
}

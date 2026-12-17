import { z } from 'zod'

export const usernameSchema = z
  .string()
  .trim()
  .min(3)
  .max(24)
  .regex(/^[a-zA-Z0-9_]+$/)

export const profileUpdateSchema = z.object({
  displayName: z.string().trim().min(1).max(60),
  bio: z.string().trim().max(160).nullable().optional(),
  avatarUrl: z.string().url().nullable().optional(),
})

export const videoPublishSchema = z.object({
  caption: z.string().trim().max(2_200),
  visibility: z.enum(['public', 'followers', 'private']),
  assetId: z.string().uuid(),
})

export const campaignCreateSchema = z.object({
  name: z.string().trim().min(3).max(100),
  objective: z.enum(['qualified_views', 'engagement', 'conversions']),
  currency: z.enum(['ZMW', 'USD']),
  totalBudgetMinor: z.number().int().positive(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
}).refine((campaign) => new Date(campaign.endsAt) > new Date(campaign.startsAt), {
  message: 'Campaign end must be after its start',
  path: ['endsAt'],
})

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>
export type VideoPublishInput = z.infer<typeof videoPublishSchema>
export type CampaignCreateInput = z.infer<typeof campaignCreateSchema>

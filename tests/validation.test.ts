import { describe, expect, test } from 'bun:test'
import {
  campaignCreateSchema,
  usernameSchema,
  videoPublishSchema,
} from '../packages/validation/src/index'

describe('ZedStream validation contracts', () => {
  test('accepts a valid username', () => {
    expect(usernameSchema.safeParse('zed_creator7').success).toBe(true)
  })

  test('rejects usernames containing spaces', () => {
    expect(usernameSchema.safeParse('zed creator').success).toBe(false)
  })

  test('requires a UUID for a video asset', () => {
    const result = videoPublishSchema.safeParse({
      caption: 'My first ZedStream video',
      visibility: 'public',
      assetId: 'not-a-uuid',
    })
    expect(result.success).toBe(false)
  })

  test('rejects campaigns whose end is before their start', () => {
    const result = campaignCreateSchema.safeParse({
      name: 'Zambia launch campaign',
      objective: 'qualified_views',
      currency: 'ZMW',
      totalBudgetMinor: 500000,
      startsAt: '2027-01-10T08:00:00.000Z',
      endsAt: '2027-01-09T08:00:00.000Z',
    })
    expect(result.success).toBe(false)
  })
})

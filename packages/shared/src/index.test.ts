import { describe, expect, it } from 'vitest'
import { playerInputSchema, selectionSchema } from './index'

describe('shared gameplay schemas', () => {
  it('accepts valid player intent', () => {
    expect(
      playerInputSchema.safeParse({
        sequence: 1,
        up: true,
        down: false,
        left: false,
        right: true,
        aimAngle: 1.2,
      }).success,
    ).toBe(true)
  })
  it('rejects unknown modes', () => {
    expect(
      selectionSchema.safeParse({
        characterId: 'nova',
        mapId: 'rooftops',
        modeId: 'ranked',
      }).success,
    ).toBe(false)
  })
})

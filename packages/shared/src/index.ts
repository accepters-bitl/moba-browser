import { z } from 'zod'
export const playerInputSchema = z.object({
  sequence: z.number().int().nonnegative(),
  up: z.boolean(),
  down: z.boolean(),
  left: z.boolean(),
  right: z.boolean(),
  aimAngle: z.number().finite(),
})
export const selectionSchema = z.object({
  characterId: z.string().min(1).max(40),
  mapId: z.string().min(1).max(40),
  modeId: z.enum(['crystal-rush', 'free-for-all', 'training']),
})
export type PlayerInput = z.infer<typeof playerInputSchema>
export type PlayerSelection = z.infer<typeof selectionSchema>
export type MatchStatus = 'idle' | 'searching' | 'ready' | 'active' | 'ended'

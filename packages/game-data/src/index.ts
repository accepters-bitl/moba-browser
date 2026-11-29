export type Miraculor = {
  id: string
  name: string
  codename: string
  artwork: { model: string; portrait: string }
  description: string
  role: 'Vanguard' | 'Striker' | 'Controller'
  health: number
  speed: number
  color: string
  attack: string
  special: string
  ultimate: string
  passive: string
}
export const miraculors: Miraculor[] = [
  {
    id: 'nova',
    name: 'Amara Vale',
    codename: 'Nova Vow',
    artwork: {
      model: '/assets/characters/nova.glb',
      portrait: '/assets/characters/nova.png',
    },
    description:
      'A mobile vanguard who bends comet-light into protective arcs.',
    role: 'Vanguard',
    health: 3200,
    speed: 245,
    color: '#e83d4d',
    attack: 'Star Lash',
    special: 'Radiant Guard',
    ultimate: 'Event Horizon',
    passive: 'Afterglow',
  },
  {
    id: 'flux',
    name: 'Ren Sato',
    codename: 'Flux Runner',
    artwork: {
      model: '/assets/characters/flux.glb',
      portrait: '/assets/characters/flux.png',
    },
    description:
      'A precise striker who redirects momentum through an energy staff.',
    role: 'Striker',
    health: 2600,
    speed: 285,
    color: '#37d6c0',
    attack: 'Pulse Staff',
    special: 'Vector Step',
    ultimate: 'Velocity Break',
    passive: 'Kinetic Charge',
  },
]
export const maps = [
  {
    id: 'lumen-rooftops',
    name: 'Lumen Rooftops',
    mode: 'Crystal Rush',
    color: '#8056d8',
  },
  {
    id: 'midnight-plaza',
    name: 'Midnight Plaza',
    mode: 'Free for All',
    color: '#e83d4d',
  },
  {
    id: 'underground-loop',
    name: 'Underground Loop',
    mode: 'Crystal Rush',
    color: '#37d6c0',
  },
  {
    id: 'riverside',
    name: 'Riverside District',
    mode: 'Training',
    color: '#ffd34e',
  },
]
export const gameModes = [
  { id: 'crystal-rush', name: 'Crystal Rush', detail: '3v3 · Claim and hold' },
  {
    id: 'free-for-all',
    name: 'Free for All',
    detail: 'Solo · Last hero standing',
  },
  { id: 'training', name: 'Training', detail: 'Solo · Development arena' },
] as const

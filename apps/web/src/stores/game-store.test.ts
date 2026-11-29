import { beforeEach, describe, expect, it } from 'vitest'
import { useGameStore } from './game-store'

describe('lobby store', () => {
  beforeEach(() =>
    useGameStore.setState({
      characterId: 'nova',
      mapId: 'lumen-rooftops',
      modeId: 'crystal-rush',
      matchmaking: false,
      sound: true,
    }),
  )
  it('changes selections and matchmaking state', () => {
    useGameStore.getState().setMap('midnight-plaza')
    useGameStore.getState().setMatchmaking(true)
    expect(useGameStore.getState()).toMatchObject({
      mapId: 'midnight-plaza',
      matchmaking: true,
    })
  })
})

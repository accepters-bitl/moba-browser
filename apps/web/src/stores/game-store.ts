import { create } from 'zustand'
import { persist } from 'zustand/middleware'
type State = {
  characterId: string
  mapId: string
  modeId: string
  matchmaking: boolean
  sound: boolean
  setCharacter: (id: string) => void
  setMap: (id: string) => void
  setMode: (id: string) => void
  setMatchmaking: (value: boolean) => void
  toggleSound: () => void
}
export const useGameStore = create<State>()(
  persist(
    (set) => ({
      characterId: 'nova',
      mapId: 'lumen-rooftops',
      modeId: 'crystal-rush',
      matchmaking: false,
      sound: true,
      setCharacter: (characterId) => set({ characterId }),
      setMap: (mapId) => set({ mapId }),
      setMode: (modeId) => set({ modeId }),
      setMatchmaking: (matchmaking) => set({ matchmaking }),
      toggleSound: () => set((state) => ({ sound: !state.sound })),
    }),
    { name: 'miraculors-settings' },
  ),
)

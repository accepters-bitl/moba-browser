import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthPage } from './features/auth/AuthPage'
import { LobbyPage } from './features/lobby/LobbyPage'
import { MiraculorsPage } from './features/miraculors/MiraculorsPage'
import { PlaceholderPage } from './components/PlaceholderPage'
import { GamePage } from './game/GamePage'
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage register />} />
      <Route path="/lobby" element={<LobbyPage />} />
      <Route path="/miraculors" element={<MiraculorsPage />} />
      <Route
        path="/shop"
        element={
          <PlaceholderPage
            title="Shop"
            detail="The Quartermaster is preparing the first collection."
          />
        }
      />
      <Route
        path="/settings"
        element={
          <PlaceholderPage
            title="Settings"
            detail="Audio, controls, and accessibility settings are in active development."
          />
        }
      />
      <Route path="/game/:roomId" element={<GamePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

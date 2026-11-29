import { useState, type ReactNode } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  Gem,
  Menu,
  MessageCircle,
  Settings,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { gameModes, maps, miraculors } from '@miraculors/game-data'
import { useGameStore } from '../../stores/game-store'
import { HeroModel } from '../../components/HeroModel'
import './lobby.css'

export function LobbyPage() {
  const navigate = useNavigate()
  const state = useGameStore()
  const [mapOpen, setMapOpen] = useState(false)
  const [modeOpen, setModeOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const hero =
    miraculors.find((item) => item.id === state.characterId) ?? miraculors[0]
  const map = maps.find((item) => item.id === state.mapId) ?? maps[0]
  const mode =
    gameModes.find((item) => item.id === state.modeId) ?? gameModes[0]
  const cycle = (direction: number) => {
    const index = maps.findIndex((item) => item.id === map.id)
    state.setMap(maps[(index + direction + maps.length) % maps.length].id)
  }
  const openDiscord = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!import.meta.env.VITE_DISCORD_INVITE_URL) {
      event.preventDefault()
      window.alert('Discord invite is not configured yet.')
    }
  }
  return (
    <main className="lobby">
      <img
        className="lobby-background"
        src="/assets/backgrounds/main-page.png"
        alt=""
        aria-hidden="true"
      />
      <div className="lobby-wash" />
      <header className="topbar">
        <button className="profile" onClick={() => navigate('/miraculors')}>
          <span className="avatar">
            <img src={hero.artwork.portrait} alt="" />
          </span>
          <span>
            <strong>RooftopRookie</strong>
            <small>LEVEL 01 · GUEST</small>
          </span>
        </button>
        <div className="wallet">
          <span>
            <Gem /> 120
          </span>
          <span>
            <Coins /> 2,450
          </span>
          <span>
            <Sparkles /> 35
          </span>
        </div>
        <button
          className="square"
          onClick={() => navigate('/settings')}
          aria-label="Settings"
        >
          <Settings />
        </button>
        <button
          className="square"
          aria-label="Menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu />
        </button>
      </header>
      <nav className="side-nav">
        <button onClick={() => navigate('/shop')}>
          <ShoppingBag />
          <span>SHOP</span>
        </button>
        <button onClick={() => navigate('/miraculors')}>
          <UserRound />
          <span>MIRACULORS</span>
        </button>
      </nav>
      <section className="hero-stage" aria-label="Select your Miraculor">
        {miraculors.map((item) => (
          <button
            key={item.id}
            className="fighter"
            style={{ '--accent': item.color } as React.CSSProperties}
            aria-label={`Select ${item.codename}`}
            aria-pressed={hero.id === item.id}
            onClick={() => state.setCharacter(item.id)}
          >
            <span className="nameplate">
              <b>{item.codename}</b>
              <small>{item.role}</small>
            </span>
            <span className="platform" />
            <HeroModel hero={item} />
          </button>
        ))}
      </section>
      <section className="bottom-dock">
        <div className="map-card">
          <button aria-label="Previous map" onClick={() => cycle(-1)}>
            <ChevronLeft />
          </button>
          <button className="map-main" onClick={() => setMapOpen(true)}>
            <span className="map-thumb" style={{ borderColor: map.color }} />
            <span>
              <small>MAP SELECT</small>
              <strong>{map.name}</strong>
            </span>
          </button>
          <button aria-label="Next map" onClick={() => cycle(1)}>
            <ChevronRight />
          </button>
        </div>
        <a
          className="discord"
          href={import.meta.env.VITE_DISCORD_INVITE_URL || undefined}
          onClick={openDiscord}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle />
          <span>
            <small>JOIN OUR</small>
            <strong>DISCORD</strong>
          </span>
          <ChevronRight />
        </a>
        <div className="play-zone">
          <button className="mode-select" onClick={() => setModeOpen(true)}>
            <span>{mode.name}</span>
            <small>{mode.detail}</small>
          </button>
          <button
            className={`play ${state.matchmaking ? 'cancel' : ''}`}
            onClick={() => state.setMatchmaking(!state.matchmaking)}
          >
            {state.matchmaking ? (
              <>
                <X /> CANCEL
              </>
            ) : (
              <>PLAY</>
            )}
          </button>
          {state.matchmaking && (
            <p className="searching">SEARCHING FOR MATCH…</p>
          )}
        </div>
      </section>
      {menuOpen && (
        <Modal title="Lobby menu" close={() => setMenuOpen(false)}>
          <button className="choice" onClick={() => navigate('/miraculors')}>
            Choose Miraculor
          </button>
          <button className="choice" onClick={() => navigate('/settings')}>
            Settings
          </button>
        </Modal>
      )}
      {mapOpen && (
        <Modal title="Choose a battlefield" close={() => setMapOpen(false)}>
          {maps.map((item) => (
            <button
              className={`choice ${item.id === map.id ? 'active' : ''}`}
              key={item.id}
              onClick={() => {
                state.setMap(item.id)
                setMapOpen(false)
              }}
            >
              <i style={{ background: item.color }} />
              <span>
                <strong>{item.name}</strong>
                <small>{item.mode}</small>
              </span>
            </button>
          ))}
        </Modal>
      )}
      {modeOpen && (
        <Modal title="Choose a game mode" close={() => setModeOpen(false)}>
          {gameModes.map((item) => (
            <button
              className={`choice ${item.id === mode.id ? 'active' : ''}`}
              key={item.id}
              onClick={() => {
                state.setMode(item.id)
                setModeOpen(false)
              }}
            >
              <span>
                <strong>{item.name}</strong>
                <small>{item.detail}</small>
              </span>
            </button>
          ))}
        </Modal>
      )}
    </main>
  )
}

function Modal({
  title,
  close,
  children,
}: {
  title: string
  close: () => void
  children: ReactNode
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <section className="modal" role="dialog" aria-modal="true">
        <header>
          <div>
            <p className="eyebrow">MATCH SETUP</p>
            <h2>{title}</h2>
          </div>
          <button onClick={close} aria-label="Close">
            <X />
          </button>
        </header>
        <div className="choice-grid">{children}</div>
      </section>
    </div>
  )
}

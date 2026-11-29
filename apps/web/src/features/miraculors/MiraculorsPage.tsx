import { ArrowLeft, Heart, MoveRight, Shield } from 'lucide-react'
import { miraculors } from '@miraculors/game-data'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../../stores/game-store'
export function MiraculorsPage() {
  const navigate = useNavigate(),
    selected = useGameStore((s) => s.characterId),
    setCharacter = useGameStore((s) => s.setCharacter)
  return (
    <main className="roster">
      <header>
        <button onClick={() => navigate('/lobby')}>
          <ArrowLeft /> LOBBY
        </button>
        <div>
          <p className="eyebrow">HERO ARCHIVE</p>
          <h1>Choose your Miraculor</h1>
        </div>
      </header>
      <div className="hero-grid">
        {miraculors.map((hero) => (
          <article
            className={hero.id === selected ? 'selected' : ''}
            key={hero.id}
            style={{ '--hero': hero.color } as React.CSSProperties}
          >
            <div className="portrait">
              <img
                src={hero.artwork.portrait}
                alt={hero.codename}
                style={{ height: '100%', maxHeight: 180 }}
              />
            </div>
            <p>{hero.name}</p>
            <h2>{hero.codename}</h2>
            <small>{hero.role}</small>
            <p>{hero.description}</p>
            <dl>
              <div>
                <Heart />
                <dt>Health</dt>
                <dd>{hero.health}</dd>
              </div>
              <div>
                <MoveRight />
                <dt>Speed</dt>
                <dd>{hero.speed}</dd>
              </div>
              <div>
                <Shield />
                <dt>Ultimate</dt>
                <dd>{hero.ultimate}</dd>
              </div>
            </dl>
            <button
              className="button primary"
              onClick={() => {
                setCharacter(hero.id)
                navigate('/lobby')
              }}
            >
              {hero.id === selected ? 'SELECTED' : 'SELECT HERO'}
            </button>
          </article>
        ))}
      </div>
    </main>
  )
}

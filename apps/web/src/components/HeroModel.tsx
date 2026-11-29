import { createElement, useEffect, useState } from 'react'
import type { Miraculor } from '@miraculors/game-data'

export function HeroModel({ hero }: { hero: Miraculor }) {
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    let active = true
    import('@google/model-viewer')
      .then(() => {
        if (active) setReady(true)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])
  return (
    <span className="hero-model" aria-hidden="true">
      {!loaded && <img src={hero.artwork.portrait} alt="" />}
      {ready &&
        createElement('model-viewer', {
          src: hero.artwork.model,
          poster: hero.artwork.portrait,
          'camera-orbit': '6deg 84deg auto',
          'field-of-view': '27deg',
          'interaction-prompt': 'none',
          exposure: '1.15',
          loading: 'eager',
          onLoad: () => setLoaded(true),
          onError: () => setLoaded(false),
        })}
    </span>
  )
}

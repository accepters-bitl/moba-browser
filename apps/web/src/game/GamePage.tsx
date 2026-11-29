import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Keyboard } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
export function GamePage() {
  const host = useRef<HTMLDivElement>(null),
    navigate = useNavigate(),
    [error, setError] = useState('')
  useEffect(() => {
    if (!host.current) return
    let game: { destroy: (removeCanvas: boolean) => void } | undefined,
      active = true
    ;(async () => {
      try {
        const Phaser = await import('phaser')
        class Arena extends Phaser.Scene {
          player!: Phaser.GameObjects.Arc
          keys!: Record<string, Phaser.Input.Keyboard.Key>
          create() {
            this.cameras.main.setBackgroundColor('#171c35')
            this.add.grid(
              600,
              400,
              1200,
              800,
              64,
              64,
              0x242b4a,
              1,
              0x343f69,
              0.6,
            )
            this.add.rectangle(600, 400, 1120, 720).setStrokeStyle(4, 0x8056d8)
            this.player = this.add
              .circle(600, 400, 22, 0xe83d4d)
              .setStrokeStyle(5, 0xffd34e)
            this.physics.add.existing(this.player)
            ;(
              this.player.body as Phaser.Physics.Arcade.Body
            ).setCollideWorldBounds(true)
            this.physics.world.setBounds(40, 40, 1120, 720)
            this.keys = this.input.keyboard!.addKeys('W,A,S,D') as Record<
              string,
              Phaser.Input.Keyboard.Key
            >
            this.cameras.main.startFollow(this.player, true, 0.08, 0.08)
            this.input.on('pointermove', (p: Phaser.Input.Pointer) =>
              this.player.setRotation(
                Phaser.Math.Angle.Between(
                  this.player.x,
                  this.player.y,
                  p.worldX,
                  p.worldY,
                ),
              ),
            )
          }
          update() {
            const body = this.player.body as Phaser.Physics.Arcade.Body
            body.setVelocity(0)
            if (this.keys.W.isDown) body.setVelocityY(-260)
            if (this.keys.S.isDown) body.setVelocityY(260)
            if (this.keys.A.isDown) body.setVelocityX(-260)
            if (this.keys.D.isDown) body.setVelocityX(260)
            body.velocity.normalize().scale(260)
          }
        }
        if (!active) return
        game = new Phaser.Game({
          type: Phaser.AUTO,
          parent: host.current!,
          width: 1200,
          height: 800,
          physics: { default: 'arcade' },
          scene: Arena,
          scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
          },
        })
      } catch {
        setError('The arena renderer could not be initialized.')
      }
    })()
    return () => {
      active = false
      game?.destroy(true)
    }
  }, [])
  if (matchMedia('(pointer: coarse)').matches)
    return (
      <main className="placeholder">
        <Keyboard />
        <h1>Desktop controls required</h1>
        <p>The development arena currently requires a keyboard and mouse.</p>
        <button className="button secondary" onClick={() => navigate('/lobby')}>
          <ArrowLeft />
          Lobby
        </button>
      </main>
    )
  return (
    <main className="game-shell">
      <header>
        <button onClick={() => navigate('/lobby')}>
          <ArrowLeft /> EXIT ARENA
        </button>
        <span>DEVELOPMENT ARENA · WASD TO MOVE · MOUSE TO AIM</span>
      </header>
      {error ? <p>{error}</p> : <div className="game-canvas" ref={host} />}
    </main>
  )
}

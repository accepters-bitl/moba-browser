import { Room, Client } from 'colyseus'
import { Schema, MapSchema, type } from '@colyseus/schema'
import { playerInputSchema } from '@miraculors/shared'
class Player extends Schema {
  @type('number') x = 600
  @type('number') y = 400
  @type('number') aimAngle = 0
}
class ArenaState extends Schema {
  @type({ map: Player }) players = new MapSchema<Player>()
  @type('string') status = 'waiting'
}
export class ArenaRoom extends Room<ArenaState> {
  maxClients = 6
  onCreate() {
    this.setState(new ArenaState())
    this.setSimulationInterval((dt) => this.update(dt), 1000 / 30)
    this.onMessage('input', (client, payload) => {
      const result = playerInputSchema.safeParse(payload)
      if (!result.success) return
      client.userData.input = result.data
    })
  }
  onJoin(client: Client) {
    this.state.players.set(client.sessionId, new Player())
  }
  onLeave(client: Client) {
    this.state.players.delete(client.sessionId)
  }
  private update(delta: number) {
    for (const client of this.clients) {
      const player = this.state.players.get(client.sessionId),
        input = client.userData?.input
      if (!player || !input) continue
      let dx = Number(input.right) - Number(input.left),
        dy = Number(input.down) - Number(input.up)
      const length = Math.hypot(dx, dy) || 1
      dx /= length
      dy /= length
      player.x = Math.max(
        40,
        Math.min(1160, player.x + (dx * 245 * delta) / 1000),
      )
      player.y = Math.max(
        40,
        Math.min(760, player.y + (dy * 245 * delta) / 1000),
      )
      player.aimAngle = input.aimAngle
    }
  }
}

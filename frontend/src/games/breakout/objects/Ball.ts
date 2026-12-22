import Phaser from 'phaser'
import { BALL_RADIUS, BALL_SPEED } from '../constants'
import { bounceAngle } from '../logic'

export class Ball extends Phaser.GameObjects.Arc {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, BALL_RADIUS, 0, 360, false, 0x22d3ee)
    scene.add.existing(this)
    scene.physics.add.existing(this)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setCircle(BALL_RADIUS)
    body.setCollideWorldBounds(true)
    body.checkCollision.down = false
    body.setBounce(1)
  }

  launch(): void {
    const angle = -Math.PI / 4
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setVelocity(Math.cos(angle) * BALL_SPEED, Math.sin(angle) * BALL_SPEED)
  }

  bounceFromPaddle(offset: number): void {
    const angle = -Math.PI / 2 + bounceAngle(offset)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setVelocity(Math.cos(angle) * BALL_SPEED, Math.sin(angle) * BALL_SPEED)
  }

  stop(): void {
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setVelocity(0, 0)
  }
}

import Phaser from 'phaser'
import { BALL_RADIUS } from '../constants'

export class Ball extends Phaser.GameObjects.Arc {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, BALL_RADIUS, 0x22d3ee)
    scene.add.existing(this)
    scene.physics.add.existing(this)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setCircle(BALL_RADIUS)
    body.setCollideWorldBounds(true)
    body.setBounce(1)
  }
}

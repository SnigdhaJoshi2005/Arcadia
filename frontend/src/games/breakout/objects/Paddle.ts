import Phaser from 'phaser'
import { PADDLE_HEIGHT, PADDLE_WIDTH } from '../constants'

export class Paddle extends Phaser.GameObjects.Rectangle {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, PADDLE_WIDTH, PADDLE_HEIGHT, 0x7c5cff)
    scene.add.existing(this)
    scene.physics.add.existing(this)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setImmovable(true)
    body.setCollideWorldBounds(true)
  }
}

import Phaser from 'phaser'
import { BRICK_HEIGHT, BRICK_WIDTH } from '../constants'

export class Brick extends Phaser.GameObjects.Rectangle {
  constructor(scene: Phaser.Scene, x: number, y: number, color: number) {
    super(scene, x, y, BRICK_WIDTH, BRICK_HEIGHT, color)
    scene.add.existing(this)
    scene.physics.add.existing(this)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setImmovable(true)
    body.setAllowGravity(false)
  }
}

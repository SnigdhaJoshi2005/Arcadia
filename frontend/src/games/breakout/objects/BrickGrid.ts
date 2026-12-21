import Phaser from 'phaser'
import { getBrickPositions } from '../logic'
import { Brick } from './Brick'

const brickColors = [0xef4444, 0xf59e0b, 0xeab308, 0x22c55e, 0x06b6d4]

export function createBrickGrid(scene: Phaser.Scene): Phaser.Physics.Arcade.Group {
  const group = scene.physics.add.group({
    immovable: true,
    allowGravity: false,
  })

  for (const position of getBrickPositions()) {
    const brick = new Brick(scene, position.x, position.y, brickColors[position.row % brickColors.length])
    group.add(brick)
  }

  return group
}

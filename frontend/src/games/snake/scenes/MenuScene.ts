import Phaser from 'phaser'
import { BOARD_TOP, GAME_HEIGHT, GAME_WIDTH } from '../constants'

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu')
  }

  create(): void {
    const centerY = BOARD_TOP + (GAME_HEIGHT - BOARD_TOP) / 2

    this.add
      .text(GAME_WIDTH / 2, centerY - 40, 'SNAKE', {
        fontFamily: 'system-ui',
        fontSize: '48px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5)

    this.add
      .text(GAME_WIDTH / 2, centerY + 30, 'Press SPACE or click to start', {
        fontFamily: 'system-ui',
        fontSize: '18px',
        color: '#94a3b8',
      })
      .setOrigin(0.5)

    this.add
      .text(GAME_WIDTH / 2, centerY + 65, 'Arrows or WASD to steer - avoid walls and your tail', {
        fontFamily: 'system-ui',
        fontSize: '14px',
        color: '#64748b',
      })
      .setOrigin(0.5)

    this.input.keyboard?.once('keydown-SPACE', () => this.scene.start('Game'))
    this.input.once('pointerdown', () => this.scene.start('Game'))
  }
}

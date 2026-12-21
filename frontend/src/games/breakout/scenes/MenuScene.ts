import Phaser from 'phaser'
import { GAME_HEIGHT, GAME_WIDTH } from '../constants'

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu')
  }

  create(): void {
    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 30, 'BREAKOUT', {
        fontFamily: 'system-ui',
        fontSize: '48px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5)

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 40, 'Press SPACE or click to start', {
        fontFamily: 'system-ui',
        fontSize: '18px',
        color: '#94a3b8',
      })
      .setOrigin(0.5)

    this.input.keyboard?.once('keydown-SPACE', () => this.scene.start('Game'))
    this.input.once('pointerdown', () => this.scene.start('Game'))
  }
}

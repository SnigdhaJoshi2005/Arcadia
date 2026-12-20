import Phaser from 'phaser'
import { GAME_HEIGHT, GAME_WIDTH } from '../config'

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game')
  }

  create(): void {
    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'Gameplay scene ready', {
        fontFamily: 'system-ui',
        fontSize: '24px',
        color: '#94a3b8',
      })
      .setOrigin(0.5)
  }
}

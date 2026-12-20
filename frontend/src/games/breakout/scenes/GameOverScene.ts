import Phaser from 'phaser'

export class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOver')
  }

  create(): void {
    this.add.text(20, 20, 'Game over', { fontFamily: 'system-ui', fontSize: '24px', color: '#ffffff' })
  }
}

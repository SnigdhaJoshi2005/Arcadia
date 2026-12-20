import Phaser from 'phaser'

export class PauseScene extends Phaser.Scene {
  constructor() {
    super('Pause')
  }

  create(): void {
    this.add.text(20, 20, 'Paused', { fontFamily: 'system-ui', fontSize: '24px', color: '#ffffff' })
  }
}

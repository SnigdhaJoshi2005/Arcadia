import Phaser from 'phaser'
import type { GameFactory } from '../types'
import { gameConfig } from './config'
import { BootScene } from './scenes/BootScene'
import { GameScene } from './scenes/GameScene'
import { MenuScene } from './scenes/MenuScene'

export const createSnakeGame: GameFactory = (parent, callbacks) => {
  const game: Phaser.Game = new Phaser.Game({
    ...gameConfig,
    parent,
    scene: [BootScene, MenuScene, GameScene],
    callbacks: {
      postBoot: () => {
        game.registry.set('gameCallbacks', callbacks)
      },
    },
  })

  return {
    destroy: () => game.destroy(true),
  }
}

import Phaser from 'phaser'
import type { GameFactory } from '../types'
import { gameConfig } from './config'
import { BootScene } from './scenes/BootScene'
import { GameOverScene } from './scenes/GameOverScene'
import { GameScene } from './scenes/GameScene'
import { MenuScene } from './scenes/MenuScene'
import { PauseScene } from './scenes/PauseScene'

export const createBreakoutGame: GameFactory = (parent, callbacks) => {
  const game: Phaser.Game = new Phaser.Game({
    ...gameConfig,
    parent,
    scene: [BootScene, MenuScene, GameScene, PauseScene, GameOverScene],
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

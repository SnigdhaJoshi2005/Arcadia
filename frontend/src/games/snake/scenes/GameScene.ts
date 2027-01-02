import Phaser from 'phaser'
import type { GameCallbacks } from '../../types'
import {
  BOARD_TOP,
  CELL_SIZE,
  GAME_HEIGHT,
  GAME_WIDTH,
  GRID_COLUMNS,
  GRID_ROWS,
  TICK_MS,
} from '../constants'
import {
  INITIAL_DIRECTION,
  createInitialSnake,
  isOppositeDirection,
  keyToDirection,
  scoreForFood,
  spawnFood,
  stepSnake,
  type Direction,
  type Point,
} from '../logic'

const HUD_HALF = BOARD_TOP / 2

export class GameScene extends Phaser.Scene {
  private snake: Point[] = []
  private food: Point | null = null
  private direction: Direction = INITIAL_DIRECTION
  private pendingDirection: Direction | null = null
  private foodEaten = 0
  private score = 0
  private startedAt = 0
  private isFinished = false
  private callbacks?: GameCallbacks
  private timer?: Phaser.Time.TimerEvent
  private scoreText!: Phaser.GameObjects.Text
  private segments: Phaser.GameObjects.Rectangle[] = []
  private foodRect?: Phaser.GameObjects.Rectangle

  constructor() {
    super('Game')
  }

  create(): void {
    this.callbacks = this.registry.get('gameCallbacks') as GameCallbacks | undefined
    this.snake = createInitialSnake()
    this.direction = INITIAL_DIRECTION
    this.pendingDirection = null
    this.foodEaten = 0
    this.score = 0
    this.startedAt = this.time.now
    this.isFinished = false
    this.segments = []
    this.foodRect = undefined

    this.add.rectangle(GAME_WIDTH / 2, HUD_HALF, GAME_WIDTH, BOARD_TOP, 0x141b34)

    const grid = this.add.graphics()
    grid.lineStyle(1, 0x334155, 0.3)
    for (let column = 0; column <= GRID_COLUMNS; column += 1) {
      const x = column * CELL_SIZE
      grid.lineBetween(x, BOARD_TOP, x, GAME_HEIGHT)
    }
    for (let row = 0; row <= GRID_ROWS; row += 1) {
      const y = BOARD_TOP + row * CELL_SIZE
      grid.lineBetween(0, y, GAME_WIDTH, y)
    }

    this.scoreText = this.add.text(20, 11, 'Score: 0   Length: 3', {
      fontFamily: 'system-ui',
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#ffffff',
    })

    this.food = spawnFood(this.snake, GRID_COLUMNS, GRID_ROWS)
    this.renderBoard()

    this.input.keyboard?.on('keydown', this.onKeyDown, this)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off('keydown', this.onKeyDown, this)
    })

    this.timer = this.time.addEvent({
      delay: TICK_MS,
      loop: true,
      callback: this.step,
      callbackScope: this,
    })
  }

  private onKeyDown(event: KeyboardEvent): void {
    const candidate = keyToDirection(event.key)
    if (!candidate) {
      return
    }
    event.preventDefault()

    const current = this.pendingDirection ?? this.direction
    if (candidate !== current && !isOppositeDirection(current, candidate)) {
      this.pendingDirection = candidate
    }
  }

  private step(): void {
    if (this.isFinished) {
      return
    }

    if (this.pendingDirection) {
      if (!isOppositeDirection(this.direction, this.pendingDirection)) {
        this.direction = this.pendingDirection
      }
      this.pendingDirection = null
    }

    const result = stepSnake(this.snake, this.direction, this.food, GRID_COLUMNS, GRID_ROWS)
    if (result.crashed) {
      this.finish(false)
      return
    }

    this.snake = result.snake
    if (result.ate) {
      this.foodEaten += 1
      this.score = scoreForFood(this.foodEaten)
      this.scoreText.setText(`Score: ${this.score}   Length: ${this.snake.length}`)
      this.callbacks?.onScoreChange?.(this.score)
      this.food = spawnFood(this.snake, GRID_COLUMNS, GRID_ROWS)
      if (!this.food) {
        this.finish(true)
        return
      }
    }

    this.renderBoard()
  }

  private renderBoard(): void {
    this.snake.forEach((segment, index) => {
      const x = segment.x * CELL_SIZE + CELL_SIZE / 2
      const y = BOARD_TOP + segment.y * CELL_SIZE + CELL_SIZE / 2
      const color = index === 0 ? 0x22d3ee : 0x38bdf8
      const rect = this.segments[index]
      if (rect) {
        rect.setPosition(x, y)
        rect.setFillStyle(color)
      } else {
        this.segments[index] = this.add.rectangle(x, y, CELL_SIZE - 2, CELL_SIZE - 2, color)
      }
    })

    for (let index = this.snake.length; index < this.segments.length; index += 1) {
      this.segments[index].destroy()
    }
    this.segments.length = this.snake.length

    if (this.food) {
      const x = this.food.x * CELL_SIZE + CELL_SIZE / 2
      const y = BOARD_TOP + this.food.y * CELL_SIZE + CELL_SIZE / 2
      if (this.foodRect) {
        this.foodRect.setPosition(x, y)
      } else {
        this.foodRect = this.add.rectangle(x, y, CELL_SIZE - 4, CELL_SIZE - 4, 0xfb7185)
      }
    } else if (this.foodRect) {
      this.foodRect.destroy()
      this.foodRect = undefined
    }
  }

  private finish(won: boolean): void {
    if (this.isFinished) {
      return
    }

    this.isFinished = true
    this.timer?.remove()
    this.timer = undefined
    this.add
      .text(
        GAME_WIDTH / 2,
        BOARD_TOP + (GAME_HEIGHT - BOARD_TOP) / 2,
        won ? 'Board cleared!' : 'Game over',
        {
          fontFamily: 'system-ui',
          fontSize: '32px',
          fontStyle: 'bold',
          color: '#ffffff',
        },
      )
      .setOrigin(0.5)

    this.callbacks?.onGameOver({
      score: this.score,
      duration: Math.max(0.1, (this.time.now - this.startedAt) / 1000),
    })
  }
}

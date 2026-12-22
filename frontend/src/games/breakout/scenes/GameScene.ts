import Phaser from 'phaser'
import type { GameCallbacks } from '../../types'
import {
  BALL_RADIUS,
  BALL_START_Y,
  GAME_HEIGHT,
  GAME_WIDTH,
  PADDLE_SPEED,
  PADDLE_WIDTH,
  PADDLE_Y,
  POINTS_PER_BRICK,
  STARTING_LIVES,
} from '../constants'
import { livesAfterLoss, scoreForBricks } from '../logic'
import { Ball } from '../objects/Ball'
import { Brick } from '../objects/Brick'
import { createBrickGrid } from '../objects/BrickGrid'
import { Paddle } from '../objects/Paddle'

type ColliderObject =
  | Phaser.Physics.Arcade.Body
  | Phaser.Physics.Arcade.StaticBody
  | Phaser.Types.Physics.Arcade.GameObjectWithBody
  | Phaser.Tilemaps.Tile

interface MovementKeys {
  left: Phaser.Input.Keyboard.Key
  right: Phaser.Input.Keyboard.Key
  a: Phaser.Input.Keyboard.Key
  d: Phaser.Input.Keyboard.Key
}

export class GameScene extends Phaser.Scene {
  private ball!: Ball
  private paddle!: Paddle
  private bricks!: Phaser.Physics.Arcade.Group
  private score = 0
  private lives = STARTING_LIVES
  private brickCount = 0
  private startedAt = 0
  private isBallInPlay = false
  private isFinished = false
  private callbacks?: GameCallbacks
  private keys?: MovementKeys
  private scoreText!: Phaser.GameObjects.Text
  private livesText!: Phaser.GameObjects.Text
  private launchText?: Phaser.GameObjects.Text

  constructor() {
    super('Game')
  }

  create(): void {
    this.callbacks = this.registry.get('gameCallbacks') as GameCallbacks | undefined
    this.score = 0
    this.lives = STARTING_LIVES
    this.brickCount = 0
    this.startedAt = this.time.now
    this.isBallInPlay = false
    this.isFinished = false

    this.physics.world.setBoundsCollision(true, true, true, false)

    this.paddle = new Paddle(this, GAME_WIDTH / 2, PADDLE_Y)
    this.ball = new Ball(this, GAME_WIDTH / 2, BALL_START_Y)
    this.bricks = createBrickGrid(this)

    this.physics.add.collider(this.ball, this.paddle, this.onPaddleHit, undefined, this)
    this.physics.add.collider(this.ball, this.bricks, this.onBrickHit, undefined, this)

    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontFamily: 'system-ui',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#ffffff',
    })
    this.livesText = this.add.text(GAME_WIDTH - 20, 20, `Lives: ${this.lives}`, {
      fontFamily: 'system-ui',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#ffffff',
    }).setOrigin(1, 0)
    this.launchText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 100, 'Press SPACE or click to launch', {
      fontFamily: 'system-ui',
      fontSize: '18px',
      color: '#94a3b8',
    }).setOrigin(0.5)

    this.keys = this.input.keyboard?.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
    }) as MovementKeys | undefined
    this.input.keyboard?.on('keydown-SPACE', this.launchBall, this)
    this.input.on('pointerdown', this.launchBall, this)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off('keydown-SPACE', this.launchBall, this)
      this.input.off('pointerdown', this.launchBall, this)
    })
  }

  update(): void {
    if (!this.keys || this.isFinished) {
      return
    }

    const movingLeft = this.keys.left.isDown || this.keys.a.isDown
    const movingRight = this.keys.right.isDown || this.keys.d.isDown
    const paddleBody = this.paddle.body as Phaser.Physics.Arcade.Body

    if (movingLeft && !movingRight) {
      paddleBody.setVelocityX(-PADDLE_SPEED)
    } else if (movingRight && !movingLeft) {
      paddleBody.setVelocityX(PADDLE_SPEED)
    } else {
      paddleBody.setVelocityX(0)
    }

    if (this.isBallInPlay && this.ball.y > GAME_HEIGHT + BALL_RADIUS) {
      this.onBallLost()
    }
  }

  private launchBall(): void {
    if (this.isBallInPlay || this.isFinished) {
      return
    }

    this.isBallInPlay = true
    this.launchText?.setVisible(false)
    this.ball.launch()
  }

  private onPaddleHit(ballObject: ColliderObject): void {
    if (!(ballObject instanceof Ball) || this.isFinished) {
      return
    }

    const offset = (ballObject.x - this.paddle.x) / (PADDLE_WIDTH / 2)
    ballObject.bounceFromPaddle(offset)
  }

  private onBrickHit(ballObject: ColliderObject, brickObject: ColliderObject): void {
    if (!(ballObject instanceof Ball) || !(brickObject instanceof Brick) || this.isFinished) {
      return
    }

    brickObject.destroy()
    this.brickCount += 1
    this.score = scoreForBricks(this.brickCount, POINTS_PER_BRICK)
    this.scoreText.setText(`Score: ${this.score}`)
    this.callbacks?.onScoreChange?.(this.score)

    if (this.bricks.countActive(true) === 0) {
      this.finish(true)
    }
  }

  private onBallLost(): void {
    this.lives = livesAfterLoss(this.lives)
    this.livesText.setText(`Lives: ${this.lives}`)

    if (this.lives <= 0) {
      this.finish(false)
      return
    }

    this.resetBall()
  }

  private resetBall(): void {
    this.isBallInPlay = false
    this.ball.stop()
    this.ball.setPosition(GAME_WIDTH / 2, BALL_START_Y)
    this.paddle.setX(GAME_WIDTH / 2)
    const paddleBody = this.paddle.body as Phaser.Physics.Arcade.Body
    paddleBody.setVelocityX(0)
    this.launchText?.setVisible(true)
  }

  private finish(won: boolean): void {
    if (this.isFinished) {
      return
    }

    this.isFinished = true
    this.isBallInPlay = false
    this.physics.pause()
    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, won ? 'Board cleared!' : 'Game over', {
        fontFamily: 'system-ui',
        fontSize: '32px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5)

    this.callbacks?.onGameOver({
      score: this.score,
      duration: (this.time.now - this.startedAt) / 1000,
    })
  }
}

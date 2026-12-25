import { UserModel } from '../models/User.model'
import { ApiError } from '../utils/ApiError'
import { signToken } from '../utils/jwt'
import { comparePassword, hashPassword } from '../utils/password'
import type { LoginInput, RegisterInput } from '../validators/auth.validator'

export interface UserResponse {
  id: string
  username: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  achievements: string[]
}

export interface AuthResult {
  token: string
  user: UserResponse
}

type UserDoc = InstanceType<typeof UserModel>

function toUserResponse(user: UserDoc): UserResponse {
  return {
    id: String(user._id),
    username: user.username,
    email: user.email,
    avatar: user.avatar ?? undefined,
    role: user.role === 'admin' ? 'admin' : 'user',
    achievements: user.achievements.map((item) => String(item)),
  }
}

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000
}

export const authService = {
  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await UserModel.findOne({ $or: [{ email: input.email }, { username: input.username }] })
    if (existing) {
      throw new ApiError(409, 'Email or username is already in use')
    }

    let user: UserDoc
    try {
      user = await UserModel.create({
        username: input.username,
        email: input.email,
        passwordHash: await hashPassword(input.password),
      })
    } catch (error: unknown) {
      if (isDuplicateKeyError(error)) {
        throw new ApiError(409, 'Email or username is already in use')
      }
      throw error
    }

    return {
      token: signToken({ sub: String(user._id), role: user.role === 'admin' ? 'admin' : 'user' }),
      user: toUserResponse(user),
    }
  },

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await UserModel.findOne({ email: input.email })
    if (!user || !(await comparePassword(input.password, user.passwordHash))) {
      throw new ApiError(401, 'Invalid email or password')
    }

    return {
      token: signToken({ sub: String(user._id), role: user.role === 'admin' ? 'admin' : 'user' }),
      user: toUserResponse(user),
    }
  },

  async me(userId: string): Promise<UserResponse> {
    const user = await UserModel.findById(userId)
    if (!user) {
      throw new ApiError(404, 'User not found')
    }
    return toUserResponse(user)
  },
}

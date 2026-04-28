import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config';
import { IUser, AuthPayload } from '../types';

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(username: string, email: string, password: string): Promise<IUser> {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('邮箱已被注册');
    }

    const existingUsername = await this.userRepository.findByUsername(username);
    if (existingUsername) {
      throw new Error('用户名已被使用');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    return this.userRepository.create({
      username,
      email,
      password: hashedPassword,
    });
  }

  async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error('邮箱或密码错误');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('邮箱或密码错误');
    }

    const payload: AuthPayload = {
      userId: user.id,
      username: user.username,
      email: user.email,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    return { user, token };
  }

  async getUserById(userId: string): Promise<IUser | null> {
    return this.userRepository.findById(userId);
  }

  async verifyToken(token: string): Promise<AuthPayload | null> {
    try {
      return jwt.verify(token, JWT_SECRET) as AuthPayload;
    } catch {
      return null;
    }
  }
}

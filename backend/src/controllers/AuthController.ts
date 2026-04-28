import { Response } from 'express';
import { RequestWithUser } from '../types';
import { AuthService } from '../services';
import { validationResult } from 'express-validator';

const authService = new AuthService();

export const register = async (req: RequestWithUser, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    const user = await authService.register(username, email, password);
    res.status(201).json({
      message: '注册成功',
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: RequestWithUser, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json({
      message: '登录成功',
      user: { id: result.user.id, username: result.user.username, email: result.user.email },
      token: result.token,
    });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};

export const getCurrentUser = async (req: RequestWithUser, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: '未授权' });
    }

    const user = await authService.getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

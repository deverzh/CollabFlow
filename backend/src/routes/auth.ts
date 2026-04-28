import { Router } from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/AuthController';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.post('/register', [
  body('username').isString().isLength({ min: 3, max: 20 }),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 }),
], authController.register);

router.post('/login', [
  body('email').isEmail(),
  body('password').isString(),
], authController.login);

router.get('/me', authenticateJWT, authController.getCurrentUser);

export default router;

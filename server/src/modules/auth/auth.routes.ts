import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import {
  registerController,
  loginController,
  meController,
} from './auth.controller.js';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts, please try again later.' },
});

router.post('/register', authLimiter, registerController);
router.post('/login', authLimiter, loginController);
router.get('/me', authMiddleware, meController);

export default router;

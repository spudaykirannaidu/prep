import { registerSchema, loginSchema } from './auth.validator.js';
import { registerUser, loginUser, getCurrentUser } from './auth.service.js';

export async function registerController(req, res, next) {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid registration data',
      });
    }

    const result = await registerUser(parsed.data);
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function loginController(req, res, next) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid login credentials',
      });
    }

    const result = await loginUser(parsed.data);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

export async function meController(req, res, next) {
  try {
    const user = await getCurrentUser(req.user.id);
    return res.json({ user });
  } catch (err) {
    return next(err);
  }
}

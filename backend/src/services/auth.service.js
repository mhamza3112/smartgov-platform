import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail } from '../repositories/user.repository.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';
import { AppError } from '../utils/errors.js';

function createToken(user) {
  return jwt.sign({ sub: user.id, role: user.role, name: user.name, email: user.email }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '1h' });
}

export async function registerUser(input) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError('Validation failed', 400, parsed.error.issues);
  }

  const existing = findUserByEmail(parsed.data.email);
  if (existing) {
    throw new AppError('User already exists', 409);
  }

  const passwordHash = bcrypt.hashSync(parsed.data.password, 10);
  const user = createUser({
    id: Date.now(),
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
    role: 'citizen',
  });

  return { token: createToken(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}

export async function loginUser(input) {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError('Validation failed', 400, parsed.error.issues);
  }

  const user = findUserByEmail(parsed.data.email);
  if (!user || !bcrypt.compareSync(parsed.data.password, user.passwordHash)) {
    throw new AppError('Invalid credentials', 401);
  }

  return { token: createToken(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}

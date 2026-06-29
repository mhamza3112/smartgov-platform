import { registerUser, loginUser } from '../services/auth.service.js';

export async function register(req, res) {
  try {
    const result = await registerUser(req.body);
    return res.status(201).json(result);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message, errors: error.details || [] });
    }
    return res.status(500).json({ message: 'Registration failed' });
  }
}

export async function login(req, res) {
  try {
    const result = await loginUser(req.body);
    return res.json(result);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message, errors: error.details || [] });
    }
    return res.status(500).json({ message: 'Login failed' });
  }
}

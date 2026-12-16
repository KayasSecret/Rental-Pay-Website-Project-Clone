const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const prisma = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'rental_pay_dev_secret_change_me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

const registerSchema = z.object({
  full_name: z.string().trim().min(2, 'Full name must be at least 2 characters.'),
  email: z.string().trim().email('Please provide a valid email address.'),
  phone: z.string().trim().optional(),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  role: z.enum(['TENANT', 'OWNER']).optional().default('TENANT'),
});

const loginSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

async function register(req, res, next) {
  try {
    const data = registerSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const password_hash = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
      data: {
        full_name: data.full_name,
        email: data.email.toLowerCase(),
        phone: data.phone || null,
        password_hash,
        role: data.role,
      },
      select: { id: true, full_name: true, email: true, phone: true, role: true, created_at: true },
    });

    const token = signToken(user);
    res.status(201).json({ message: 'Registration successful.', token, user });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const data = loginSchema.parse(req.body);
    const userRecord = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });

    if (!userRecord) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(data.password, userRecord.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = {
      id: userRecord.id,
      full_name: userRecord.full_name,
      email: userRecord.email,
      phone: userRecord.phone,
      role: userRecord.role,
      created_at: userRecord.created_at,
    };

    const token = signToken(user);
    res.json({ message: 'Login successful.', token, user });
  } catch (err) {
    next(err);
  }
}

async function getMe(req, res) {
  res.json({ user: req.user });
}

async function logout(_req, res) {
  res.json({ message: 'Logged out successfully.' });
}

module.exports = { register, login, getMe, logout };

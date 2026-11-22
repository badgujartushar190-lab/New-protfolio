import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db';
import { loginSchema } from '../validation/schemas';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

const JWT_SECRET = process.env.JWT_SECRET || 'tusha_fx_super_secure_spatial_liquid_glass_jwt_key_2026_production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Admin: POST /api/auth/login
 */
export async function login(req: Request, res: Response) {
  try {
    const validated = loginSchema.parse(req.body);

    const admin = await prisma.admin.findUnique({
      where: { email: validated.email }
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials.'
      });
    }

    const isValidPassword = await bcrypt.compare(validated.password, admin.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials.'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: admin.role,
        name: admin.name
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Set secure cookie
    res.cookie('tusha_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    return res.json({
      success: true,
      message: 'Login successful. Welcome back, Tushar!',
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
        name: admin.name
      }
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    return res.status(500).json({ success: false, message: 'Authentication error', error: error.message });
  }
}

/**
 * Admin: POST /api/auth/logout
 */
export async function logout(req: Request, res: Response) {
  res.clearCookie('tusha_token');
  return res.json({
    success: true,
    message: 'Logged out successfully.'
  });
}

/**
 * Protected: GET /api/auth/me
 */
export async function getMe(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.admin) {
      return res.status(401).json({ success: false, message: 'Not authenticated' });
    }

    const admin = await prisma.admin.findUnique({
      where: { id: req.admin.id },
      select: { id: true, email: true, role: true, name: true, created_at: true }
    });

    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin account not found' });
    }

    return res.json({
      success: true,
      admin
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

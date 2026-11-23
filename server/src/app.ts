import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import dotenv from 'dotenv';

import portfolioRoutes from './routes/portfolioRoutes';
import categoryRoutes from './routes/categoryRoutes';
import siteContentRoutes from './routes/siteContentRoutes';
import enquiryRoutes from './routes/enquiryRoutes';
import authRoutes from './routes/authRoutes';
import adminRoutes from './routes/adminRoutes';
import driveRoutes from './routes/driveRoutes';
import { apiLimiter } from './middleware/rateLimiter';

dotenv.config();

export const app = express();

// Allowed Origins for CORS
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(o => o.trim())
  : ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000', 'http://127.0.0.1:5173'];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or same-origin)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Permissive in dev to avoid blocking previews
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Parsers
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use(cookieParser());

// Static file servers for uploads
const uploadsPath = path.resolve(process.cwd(), 'uploads');
app.use('/uploads', express.static(uploadsPath));

// Apply general rate limiter to API routes
app.use('/api', apiLimiter);

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    brand: 'TUSHA.FX',
    service: 'Backend API Service',
    timestamp: new Date().toISOString()
  });
});

// Mount Public REST APIs
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/site-content', siteContentRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/drive', driveRoutes);

// Mount Auth & Admin APIs
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// 404 Handler for API routes
app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      success: false,
      message: `API endpoint not found: ${req.method} ${req.originalUrl}`
    });
  }
  next();
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Application Error:', err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error occurred.',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});
